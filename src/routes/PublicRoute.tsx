import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import { AuthLayout } from '@/components/layout/AuthLayout'

/** Bảo vệ route — chuyển về trang chủ nếu đã đăng nhập */
export const PublicRoute = () => {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="page-loading">
        <LoadingSpinner />
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return (
    <AuthLayout>
      <Outlet />
    </AuthLayout>
  )
}
