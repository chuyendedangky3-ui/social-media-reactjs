import apiClient from '@/api/axios'
import { refreshAccessTokenRequest } from '@/api/tokenRefresh'
import type { AuthResponse, LoginRequest, RegisterRequest, User } from '@/types/auth.types'
import { logger } from '@/utils/logger'

/** Profile từ GET /users/me */
interface UserProfileResponse {
  id: string
  username: string
  email?: string
  role?: string
}

/** Map profile BE sang User FE (BE không có trường name) */
const mapUserProfile = (profile: UserProfileResponse): User => ({
  id: profile.id,
  username: profile.username,
  email: profile.email,
  name: profile.username,
})

/** API xác thực — gọi backend thật */
export const authApi = {
  /** Đăng nhập bằng username + password */
  async login(data: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/login', {
        username: data.username,
        password: data.password,
      })
      return response.data
    } catch (error) {
      logger.error('Đăng nhập thất bại', error)
      throw error
    }
  },

  /** Đăng ký tài khoản mới */
  async register(data: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/register', {
        name: data.name,
        email: data.email,
        password: data.password,
      })
      return response.data
    } catch (error) {
      logger.error('Đăng ký thất bại', error)
      throw error
    }
  },

  /** Làm mới access token — BE dùng HTTP-only cookie */
  async refreshAccessToken(): Promise<AuthResponse> {
    try {
      const accessToken = await refreshAccessTokenRequest()
      return { accessToken }
    } catch (error) {
      logger.error('Làm mới token thất bại', error)
      throw error
    }
  },

  /** Lấy thông tin user hiện tại */
  async getMe(): Promise<User> {
    try {
      const response = await apiClient.get<UserProfileResponse>('/users/me')
      return mapUserProfile(response.data)
    } catch (error) {
      logger.error('Lấy thông tin user thất bại', error)
      throw error
    }
  },

  /** Đăng xuất */
  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout')
    } catch (error) {
      logger.error('Đăng xuất thất bại', error)
      throw error
    }
  },
}
