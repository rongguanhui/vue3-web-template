import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/authStore'
import { registerApi } from '@/api/auth'
import type { RegisterRequest } from '@/types/auth'
import { useI18n } from 'vue-i18n'

/**
 * @description 封装忠诚度平台的认证表单逻辑
 */
export function useAuthForm() {
  // --- 通用状态 ---
  const isLoading = ref<boolean>(false)

  const { t } = useI18n()
  const authStore = useAuthStore()
  const router = useRouter()

  // --- 注册模块 ---
  const registerFormRef = ref<FormInstance>()
  const registerForm = reactive({
    fullName: '',
    workEmail: '',
    agreeToTerms: false,
  })

  const validatePass = (_rule: unknown, value: string, callback: (error?: Error) => void) => {
    if (value === '') {
      callback(new Error('请输入密码'))
    } else if (value.length < 8) {
      callback(new Error('密码不能少于8个字符'))
    } else {
      callback()
    }
  }

  const registerRules = reactive<FormRules>({
    fullName: [{ required: true, message: 'Please enter your name', trigger: 'blur' }],
    workEmail: [
      { required: true, message: 'Please enter your work email', trigger: 'blur' },
      { type: 'email', message: 'Please enter a valid email address' },
    ],
    password: [
      {
        required: true,
        message: 'Password must be at least 8 characters',
        trigger: 'blur',
        min: 8,
      },
    ],
    agreeToTerms: [
      {
        validator: (_rule, value, callback) =>
          value ? callback() : callback(new Error('You must agree to the terms')),
      },
    ],
  })

  /**
   * 处理新组织注册
   */
  const handleRegister = async (): Promise<void> => {
    if (!registerFormRef.value) return
    try {
      isLoading.value = true
      const isValid = await registerFormRef.value.validate()
      if (isValid) {
        // 映射表单数据到 API 请求体
        const payload: RegisterRequest = {
          organizationName: registerForm.organizationName,
          fullName: registerForm.fullName,
          email: registerForm.workEmail,
          password: registerForm.password,
          brandName: registerForm.brandName,
          agreeToTerms: registerForm.agreeToTerms,
        }

        // 调用registerApi
        await registerApi(payload)

        // Store the email temporarily so the verify page can access it.
        // Session storage is cleared when the browser tab is closed.
        sessionStorage.setItem('user_email_for_verification', payload.email)

        ElMessage({
          type: 'success',
          message: 'Registration successful! Please check your email to verify your account.',
          duration: 3000,
        })

        await router.push({ name: 'VerifyEmail' })
      }
    } catch (error) {
      console.error('Registration failed:', error)
    } finally {
      isLoading.value = false
    }
  }

  // --- 登录模块 ---
  const loginFormRef = ref<FormInstance>()
  const loginForm = reactive({
    workEmail: '',
    password: '',
  })

  const loginRules = reactive<FormRules>({
    workEmail: [
      { required: true, message: '请输入工作邮箱', trigger: 'blur' },
      { type: 'email', message: '请输入有效的邮箱地址', trigger: 'blur' },
    ],
    password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  })

  /**
   * 处理用户登录
   */
  const handleLogin = async (): Promise<void> => {
    if (!loginFormRef.value) return
    try {
      isLoading.value = true
      const isValid = await loginFormRef.value.validate()
      if (isValid) {
        await authStore.login({
          email: loginForm.workEmail,
          password: loginForm.password,
        })
      }
    } catch (error) {
      console.error('Login failed:', error)
    } finally {
      isLoading.value = false
    }
  }

  return {
    isLoading,
    registerForm,
    registerRules,
    registerFormRef,
    handleRegister,
    loginForm,
    loginRules,
    loginFormRef,
    handleLogin,
  }
}
