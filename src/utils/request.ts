import axios, { type InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '@/stores/authStore'
import { ElMessage } from 'element-plus'
import { refreshTokenApi } from '@/api/auth'

// 创建 Axios 实例
const api = axios.create({
  // 从 OpenAPI "servers" 部分获取 baseURL
  baseURL: import.meta.env.VITE_APP_API_BASE_URL,
  timeout: 10000, // 请求超时
})

// **请求拦截器**
// 在每个请求发送前，检查是否存在 token，如果存在则添加到请求头中
api.interceptors.request.use(
  (config) => {
    // 必须在拦截器内部获取 store 实例，以避免 Pinia 未初始化的问题
    const authStore = useAuthStore()

    if (authStore.accessToken && config.headers && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${authStore.accessToken}`
    }
    if (authStore.activeTenantId && config.headers) {
      config.headers['X-Tenant-Id'] = authStore.activeTenantId
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// 用于防止多个请求同时触发 token 刷新
let isRefreshing = false
let failedQueue: { resolve: (value: any) => void; reject: (reason?: any) => void }[] = []

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error)
    } else {
      prom.resolve(token)
    }
  })
  failedQueue = []
}

// **响应拦截器** (可选，但推荐用于统一错误处理)
api.interceptors.response.use(
  (response) => {
    // 后端返回的标准化响应体结构为 { code, message, data }
    const res = response.data

    if (res.code && res.code !== 200) {
      ElMessage.error(res.message || 'An unknown error occurred')
      return Promise.reject(new Error(res.message || 'Error'))
    }
    // For endpoints that don't follow the {code, message, data} structure (like some external APIs)
    // or for direct data responses, we just return the data.
    return res.data !== undefined ? res.data : res
  },
  async (error) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }
    const authStore = useAuthStore()

    // Define a list of URLs that should NOT trigger a token refresh.
    const excludedUrls = ['/api/auth/logout', '/api/auth/refresh']

    // Check if it's a 401 error and not a retry or refresh token request itself
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !excludedUrls.includes(originalRequest.url || '')
    ) {
      if (isRefreshing) {
        // If a refresh is already in progress, queue the original request
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        }).then((token) => {
          originalRequest.headers!.Authorization = `Bearer ${token}`
          return api(originalRequest)
        })
      }

      originalRequest._retry = true
      isRefreshing = true

      const { refreshToken } = authStore
      if (!refreshToken) {
        isRefreshing = false
        authStore.logout()
        return Promise.reject(error)
      }

      try {
        const refreshResponse = await refreshTokenApi({ refreshToken })
        const { accessToken: newAccessToken, refreshToken: newRefreshToken } = refreshResponse

        authStore.setTokens(newAccessToken, newRefreshToken)

        // Update the header of the original failed request
        originalRequest.headers!.Authorization = `Bearer ${newAccessToken}`

        // Retry all queued requests with the new token
        processQueue(null, newAccessToken)

        // Retry the original request
        return api(originalRequest)
      } catch (refreshError) {
        // If the refresh token fails, logout the user
        processQueue(refreshError, null)
        authStore.logout()
        ElMessage.error('Your session has expired. Please log in again.')
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    // force a logout immediately.
    if (error.response?.status === 401 && excludedUrls.includes(originalRequest.url || '')) {
      authStore.logout()
      return Promise.reject(error)
    }

    // For non-401 errors, just pass them along
    const errorMessage = error.response?.data?.message || error.message || 'Request Error'
    ElMessage.error(errorMessage)
    return Promise.reject(error)
  },
)

export default api
