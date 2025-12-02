import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
// **引入真实的 API 服务**
import { loginApi, getMeApi, logoutApi } from '@/api/auth'
// **引入真实的类型**
import type { AuthRequest, TenantDto, UserSummaryDto } from '@/types/auth'

function getStoredJson<T>(key: string, defaultValue: T): T {
  const item = localStorage.getItem(key)
  if (!item || item === 'undefined') {
    return defaultValue
  }
  try {
    return JSON.parse(item)
  } catch (e) {
    console.error(`Error parsing localStorage item ${key}:`, e)
    return defaultValue
  }
}

export const useAuthStore = defineStore('auth', () => {
  const router = useRouter()

  // --- State ---
  const accessToken = ref<string | null>(localStorage.getItem('accessToken'))
  const refreshToken = ref<string | null>(localStorage.getItem('refreshToken'))
  const user = ref<UserSummaryDto | null>(getStoredJson('user', null))
  const availableTenants = ref<TenantDto[]>(getStoredJson('availableTenants', []))
  const activeTenant = ref<TenantDto | null>(getStoredJson('activeTenant', null))

  const userDetail = ref<any>(null)

  // --- Getters ---
  const isAuthenticated = computed(() => !!accessToken.value)
  const activeTenantId = computed(() => activeTenant.value?.tenantId || null)

  // --- Actions ---
  const clearAuthData = () => {
    accessToken.value = null
    refreshToken.value = null
    user.value = null
    activeTenant.value = null
    availableTenants.value = []
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
    localStorage.removeItem('activeTenant')
    localStorage.removeItem('availableTenants')
    // We don't remove 'last_used_tenant_id' on logout
  }

  /**
   * @description Handles the new, streamlined login flow.
   */
  async function login(authRequest: AuthRequest): Promise<void> {
    const response = await loginApi(authRequest)

    // Set all state from the response
    accessToken.value = response.accessToken
    refreshToken.value = response.refreshToken
    user.value = response.user
    activeTenant.value = response.tenant

    // Persist to localStorage
    localStorage.setItem('accessToken', response.accessToken)
    localStorage.setItem('refreshToken', response.refreshToken)
    localStorage.setItem('user', JSON.stringify(response.user))
    localStorage.setItem('activeTenant', JSON.stringify(response.tenant))
    localStorage.setItem('availableTenants', JSON.stringify(response.availableTenants))
    // Set the last used tenant for the next login
    localStorage.setItem('last_used_tenant_id', response.tenant.tenantId.toString())

    await router.push({ name: 'Dashboard' })
  }

  /**
   * @description A dedicated action to update tokens, used by the interceptor.
   */
  function setTokens(newAccessToken: string, newRefreshToken?: string) {
    accessToken.value = newAccessToken
    localStorage.setItem('accessToken', newAccessToken)

    if (newRefreshToken) {
      refreshToken.value = newRefreshToken
      localStorage.setItem('refreshToken', newRefreshToken)
    }
  }

  /**
   * 获取并存储当前用户上下文
   */
  async function fetchUserContext(): Promise<void> {
    if (isAuthenticated.value) {
      userDetail.value = await getMeApi()
    }
  }

  async function logout(): Promise<void> {
    try {
      await logoutApi()
    } catch (error) {
      console.error('Logout API failed, proceeding with client-side logout:', error)
    } finally {
      clearAuthData()
      await router.push({ name: 'Login' })
    }
  }

  return {
    accessToken,
    refreshToken,
    user,
    availableTenants,
    activeTenant,
    isAuthenticated,
    activeTenantId,
    setTokens,
    fetchUserContext,
    login,
    logout,
  }
})
