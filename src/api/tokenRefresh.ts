import axios from 'axios'
import type { ApiResponse } from '@/types/api.types'
import type { AuthResponse } from '@/types/auth.types'
import { setAccessToken } from '@/utils/token'
import { logger } from '@/utils/logger'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

/** Client riêng — không gắn interceptor 401 để tránh vòng lặp vô hạn */
const refreshClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/** Gọi refresh token — BE đọc refreshToken từ HTTP-only cookie */
export const refreshAccessTokenRequest = async (): Promise<string> => {
  const response = await refreshClient.post<ApiResponse<AuthResponse>>('/auth/refresh')
  const body = response.data

  if (body?.success && body.data?.accessToken) {
    setAccessToken(body.data.accessToken)
    logger.info('Đã làm mới access token qua cookie')
    return body.data.accessToken
  }

  throw new Error('REFRESH_FAILED')
}
