import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/common/Button'
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher'

/** Header dùng chung */
export const Header = () => {
  const { t } = useTranslation()
  const { isAuthenticated, user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
  }

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">
          Heyoy
        </Link>

        <nav className="header__nav">
          <LanguageSwitcher />

          {isAuthenticated ? (
            <div className="header__user">
              <span className="header__username">{user?.name}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                {t('common.logout')}
              </Button>
            </div>
          ) : (
            <div className="header__auth-links">
              <Link to="/login" className="header__link">
                {t('auth.loginButton')}
              </Link>
              <Link to="/register" className="header__link header__link--primary">
                {t('auth.registerButton')}
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
