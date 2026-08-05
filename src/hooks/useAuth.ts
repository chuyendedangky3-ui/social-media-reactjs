import { useContext } from 'react'
import { AuthContext } from '@/contexts/AuthContextValue'

/** Hook truy cập ngữ cảnh xác thực */
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
