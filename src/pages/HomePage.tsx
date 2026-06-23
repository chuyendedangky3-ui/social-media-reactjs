import { useTranslation } from 'react-i18next'
import { useAuth } from '@/hooks/useAuth'
import { Card } from '@/components/common/Card'

/** Trang chủ — hiển thị sau khi đăng nhập */
export const HomePage = () => {
  const { t } = useTranslation()
  const { user } = useAuth()

  return (
    <div className="home-page">
      
    </div>
  )
}
