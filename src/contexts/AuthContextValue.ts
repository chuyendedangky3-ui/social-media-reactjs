import { createContext } from 'react'
import type { AuthState, LoginRequest, RegisterRequest } from '@/types/auth.types'

export interface AuthContextValue extends AuthState {
  login: (data: LoginRequest) => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
