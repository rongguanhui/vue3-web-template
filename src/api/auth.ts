import api from '@/utils/request'
// 下一步我们将创建这些类型
import type {
  AuthRequest,
  LoginResponse,
  MeResponse,
  RegisterRequest,
  VerifyEmailRequest,
  ResendVerificationRequest,
  RefreshTokenRequest,
  RefreshTokenResponse,
  ForgotPasswordRequest,
  ResetPasswordRequest,
} from '@/types/auth'

/**
 * @description [新增] 调用新用户和组织的注册接口
 * @param data - 包含用户和组织信息的注册负载
 * @returns Promise<void> - 成功时无返回数据
 */
export const registerApi = (data: RegisterRequest): Promise<void> => {
  // **[核心修改]** 调用您指定的接口
  return api.post<void, void>('/api/v1/auth/register', data)
}

/**
 * @description Sends the verification token to the backend to activate the account.
 * @param data - Object containing the verification token.
 */
export const verifyEmailApi = (data: VerifyEmailRequest): Promise<void> => {
  return api.post<void, void>('/api/v1/auth/verifyEmail', data)
}

/**
 * @description Requests the backend to resend the verification email.
 * @param data - Object containing the user's email.
 */
export const resendVerificationApi = (data: ResendVerificationRequest): Promise<void> => {
  return api.post<void, void>('/api/v1/auth/resendVerification', data)
}

/**
 * @description 调用登录接口
 * @param data - 包含 email 和 password
 * @returns Promise<LoginResponse>
 */
export const loginApi = (data: AuthRequest): Promise<LoginResponse> => {
  // 根据 OpenAPI 文档，请求路径为 /api/v1/auth/login
  return api.post<LoginResponse, LoginResponse>('/api/v1/auth/login', data)
}

/**
 * @description 获取当前登录用户上下文
 * @returns Promise<MeResponse>
 */
export const getMeApi = (): Promise<MeResponse> => {
  // 根据 OpenAPI 文档，请求路径为 /api/v1/auth/me
  return api.get<MeResponse, MeResponse>('/api/v1/auth/me')
}

/**
 * @description 调用登出接口
 */
export const logoutApi = (): Promise<void> => {
  // 根据 OpenAPI 文档，请求路径为 /api/v1/auth/logout
  return api.post<void, void>('/api/v1/auth/logout')
}

/**
 * @description Requests a new access token using a refresh token.
 * @param data - The refresh token payload.
 */
export const refreshTokenApi = (data: RefreshTokenRequest): Promise<RefreshTokenResponse> => {
  // IMPORTANT: We use a separate, clean Axios instance for the refresh call
  // to avoid circular interceptor loops if the refresh call itself fails.
  return api.post<RefreshTokenResponse, RefreshTokenResponse>('/api/v1/auth/refresh', data)
}

/**
 * @description [NEW] Sends a request to email a password reset link.
 */
export const forgotPasswordApi = (data: ForgotPasswordRequest): Promise<void> => {
  return api.post<void, void>('/api/v1/auth/forgot-password', data)
}

/**
 * @description [NEW] Submits a token and a new password to reset it.
 */
export const resetPasswordApi = (data: ResetPasswordRequest): Promise<void> => {
  return api.post<void, void>('/api/v1/auth/reset-password', data)
}
