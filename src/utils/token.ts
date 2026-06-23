import { jwtDecode } from 'jwt-decode'
import type { JwtPayload } from '@/types/auth.types'
import { logger } from '@/utils/logger'

/** Access token lưu RAM — F5 sẽ mất, khôi phục qua POST /auth/refresh + cookie */
let accessToken: string | null = null

/** Key cũ — xóa khi migrate sang memory storage */
const LEGACY_ACCESS_TOKEN_KEY = 'access_token'
const LEGACY_REFRESH_TOKEN_KEY = 'refresh_token'

const AUTH_CHANNEL_NAME = 'auth-token-sync'

type AuthChannelMessage =
  | { type: 'ACCESS_TOKEN_UPDATED'; accessToken: string }
  | { type: 'LOGOUT' }

let authChannel: BroadcastChannel | null = null

/** Đồng bộ access token giữa các tab (social web thường mở nhiều tab) */
const getAuthChannel = (): BroadcastChannel | null => {
  if (typeof BroadcastChannel === 'undefined') {
    return null
  }

  if (!authChannel) {
    authChannel = new BroadcastChannel(AUTH_CHANNEL_NAME)
    authChannel.onmessage = (event: MessageEvent<AuthChannelMessage>) => {
      const message = event.data
      if (message.type === 'ACCESS_TOKEN_UPDATED') {
        accessToken = message.accessToken
        logger.debug('Đã đồng bộ access token từ tab khác')
      } else if (message.type === 'LOGOUT') {
        accessToken = null
      }
    }
  }

  return authChannel
}

/** Xóa token legacy trong localStorage (migration từ phiên bản cũ) */
const purgeLegacyTokenStorage = (): void => {
  localStorage.removeItem(LEGACY_ACCESS_TOKEN_KEY)
  localStorage.removeItem(LEGACY_REFRESH_TOKEN_KEY)
}

purgeLegacyTokenStorage()

/** Lưu access token vào RAM */
export const setAccessToken = (token: string): void => {
  accessToken = token
  getAuthChannel()?.postMessage({ type: 'ACCESS_TOKEN_UPDATED', accessToken: token })
  logger.debug('Đã lưu access token vào bộ nhớ')
}

/** Lấy access token từ RAM */
export const getAccessToken = (): string | null => accessToken

/** Xóa toàn bộ token trong memory (+ legacy storage) */
export const clearTokens = (): void => {
  accessToken = null
  purgeLegacyTokenStorage()
  getAuthChannel()?.postMessage({ type: 'LOGOUT' })
  logger.debug('Đã xóa toàn bộ token')
}

/** Kiểm tra token còn hạn hay không */
export const isTokenValid = (token: string): boolean => {
  try {
    const payload = jwtDecode<JwtPayload>(token)
    const now = Math.floor(Date.now() / 1000)
    return payload.exp > now
  } catch {
    return false
  }
}

/** Giải mã payload JWT */
export const decodeToken = (token: string): JwtPayload | null => {
  try {
    return jwtDecode<JwtPayload>(token)
  } catch (error) {
    logger.error('Giải mã token thất bại', error)
    return null
  }
}
