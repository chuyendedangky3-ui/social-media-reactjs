import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { authApi } from '@/api/auth.api'
import type { AuthState, LoginRequest, RegisterRequest, User } from '@/types/auth.types'
import {
  clearTokens,
  getAccessToken,
  isTokenValid,
  setAccessToken,
} from '@/utils/token'
import { logger } from '@/utils/logger'

interface AuthContextValue extends AuthState {
  login: (data: LoginRequest) => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

interface AuthProviderProps {
  children: ReactNode
}

/** Provider quản lý trạng thái xác thực JWT */
export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  /**
   * Khôi phục session sau F5:
   * access token trong RAM bị mất → gọi refresh (cookie HttpOnly) → getMe
   */
  const initAuth = useCallback(async () => {
    try {
      const token = getAccessToken()

      if (!token || !isTokenValid(token)) {
        await authApi.refreshAccessToken()
      }

      const currentUser = await authApi.getMe()
      setUser(currentUser)
      logger.info('Đã khôi phục phiên đăng nhập', { userId: currentUser.id })
    } catch (error) {
      logger.error('Khởi tạo xác thực thất bại', error)
      clearTokens()
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    initAuth()
  }, [initAuth])

  /** Xử lý đăng nhập */
  const login = useCallback(async (data: LoginRequest) => {
    try {
      const response = await authApi.login(data)
      setAccessToken(response.accessToken)

      const currentUser = response.user ?? (await authApi.getMe())
      setUser(currentUser)
      logger.info('Người dùng đã đăng nhập', { userId: currentUser.id })
    } catch (error) {
      logger.error('Lỗi đăng nhập trong context', error)
      throw error
    }
  }, [])

  /** Xử lý đăng ký */
  const register = useCallback(async (data: RegisterRequest) => {
    try {
      const response = await authApi.register(data)
      setAccessToken(response.accessToken)

      const currentUser = response.user ?? (await authApi.getMe())
      setUser(currentUser)
      logger.info('Người dùng đã đăng ký', { userId: currentUser.id })
    } catch (error) {
      logger.error('Lỗi đăng ký trong context', error)
      throw error
    }
  }, [])

  /** Xử lý đăng xuất */
  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } catch (error) {
      logger.error('Lỗi đăng xuất trong context', error)
    } finally {
      clearTokens()
      setUser(null)
      logger.info('Người dùng đã đăng xuất')
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout,
    }),
    [user, isLoading, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
