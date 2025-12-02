export interface ApiResponseVoid {
  code: number
  message: string
  data: null
}

export interface AuthRequest {
  email: string
  password: string
}

/**
 * @description Corresponds to the UserSummaryDto schema.
 */
export interface UserSummaryDto {
  id: number
  email: string
  fullName: string
}

export interface TenantDto {
  tenantId: number
  tenantName: string
  organizationId: number
  role: string
  roleId: number
}

export interface OrganizationDto {
  id: number
  name: string
  status: string
}

/**
 * @description 对应 /api/auth/register 接口的请求体
 */
export interface RegisterRequest {
  fullName: string
  email: string
  password: string
  organizationName: string
  brandName?: string
  agreeToTerms: boolean
}

/**
 * @description Request body for the email verification endpoint.
 */
export interface VerifyEmailRequest {
  token: string
}

/**
 * @description Request body for the resend verification email endpoint.
 */
export interface ResendVerificationRequest {
  email: string
}

/**
 * @description Corresponds to the new LoginResponse record.
 */
export interface LoginResponse {
  accessToken: string
  refreshToken: string
  user: UserSummaryDto
  organization: OrganizationDto
  tenant: TenantDto
}

// 对应 MeResponse schema
export interface MeResponse {
  user: {
    id: number
    email: string
    fullName: string
  }
  organization: {
    id: number
    name: string
    role: string
  }
  tenants: {
    id: number
    name: string
    roleName: string
  }[]
}

/**
 * @description Request body for the token refresh endpoint.
 */
export interface RefreshTokenRequest {
  refreshToken: string
}

/**
 * @description Response body for a successful token refresh.
 */
export interface RefreshTokenResponse {
  accessToken: string
  refreshToken: string // The backend might issue a new refresh token (rotation)
}

/**
 * @description Request body for the forgot password endpoint.
 */
export interface ForgotPasswordRequest {
  email: string
}

/**
 * @description Request body for the reset password endpoint.
 */
export interface ResetPasswordRequest {
  token: string
  newPassword: string
}
