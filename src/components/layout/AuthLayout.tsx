import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher'

interface AuthLayoutProps {
  children: ReactNode
}

/** Layout cho trang login/register */
export const AuthLayout = ({ children }: AuthLayoutProps) => {
  const { t } = useTranslation()

  return (
    <div className="layout layout--auth">
      <div className="auth-layout__top">
        <Link to="/" className="auth-layout__logo">
          {t('common.appName')}
        </Link>
        <LanguageSwitcher />
      </div>

      <main className="auth-layout__main">
        <div className="auth-layout__content">{children}</div>
      </main>
    </div>
  )
}
