import axios, {
  type AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'
import type { ApiResponse } from '@/types/api.types'
import { refreshAccessTokenRequest } from '@/api/tokenRefresh'
import { getAccessToken, clearTokens, setAccessToken } from '@/utils/token'
import { logger } from '@/utils/logger'

/** Bóc tách ApiResponse { success, data } từ backend */
const unwrapApiResponse = (response: AxiosResponse): AxiosResponse => {
  const body = response.data as ApiResponse<unknown> | undefined

  if (body && typeof body === 'object' && body.success === true && 'data' in body) {
    response.data = body.data
  }

  return response
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

/** Axios instance dùng chung cho toàn bộ lời gọi API */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

let isRefreshing = false
let refreshQueue: Array<{
  resolve: (token: string) => void
  reject: (error: unknown) => void
}> = []

/** Xử lý hàng đợi request chờ refresh token xong */
const processRefreshQueue = (error: unknown | null, token: string | null = null) => {
  refreshQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error)
    } else if (token) {
      resolve(token)
    }
  })
  refreshQueue = []
}

/** Chuyển về trang đăng nhập khi refresh thất bại */
const forceLogout = () => {
  clearTokens()
  if (window.location.pathname !== '/login') {
    window.location.href = '/login'
  }
}

const isAuthEndpoint = (url: string): boolean =>
  url.includes('/auth/login') ||
  url.includes('/auth/register') ||
  url.includes('/auth/refresh')

/** Gắn JWT + log request để dễ debug trên Network/Console */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken()
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }

    const method = config.method?.toUpperCase() ?? 'GET'
    const url = `${config.baseURL ?? ''}${config.url ?? ''}`
    logger.info(`Gọi API: ${method} ${url}`, config.data)

    return config
  },
  (error: AxiosError) => {
    logger.error('Lỗi interceptor request', error.message)
    return Promise.reject(error)
  },
)

/** 401 → thử làm mới token → gọi lại request; thất bại → đăng xuất */
apiClient.interceptors.response.use(
  (response) => {
    const unwrapped = unwrapApiResponse(response)
    logger.info(`Phản hồi API: ${response.status} ${response.config.url}`, unwrapped.data)
    return unwrapped
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined
    const url = originalRequest?.url ?? ''

    logger.error(`Lỗi API: ${error.response?.status ?? 'MẠNG'} ${url}`, error.response?.data)

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isAuthEndpoint(url)
    ) {
      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          refreshQueue.push({ resolve, reject })
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`
          return apiClient(originalRequest)
        })
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        const newAccessToken = await refreshAccessTokenRequest()
        setAccessToken(newAccessToken)
        processRefreshQueue(null, newAccessToken)
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
        return apiClient(originalRequest)
      } catch (refreshError) {
        logger.warn('Làm mới token thất bại — đang đăng xuất', refreshError)
        processRefreshQueue(refreshError, null)
        forceLogout()
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  },
)

export default apiClient
