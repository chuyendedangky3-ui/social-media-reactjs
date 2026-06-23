/** Thông tin người dùng */
export interface User {
  id: string
  username: string
  email?: string
  name: string
  createdAt?: string
  updatedAt?: string
}

/** Payload JWT decode */
export interface JwtPayload {
  sub: string
  username: string
  email?: string
  name: string
  exp: number
  iat: number
}

/** Request đăng nhập */
export interface LoginRequest {
  username: string
  password: string
}

/** Request đăng ký */
export interface RegisterRequest {
  name: string
  email: string
  password: string
  confirmPassword: string
}

/** Response auth từ API */
export interface AuthResponse {
  accessToken: string
  refreshToken?: string
  user?: User
}

/** Trạng thái auth context */
export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}
