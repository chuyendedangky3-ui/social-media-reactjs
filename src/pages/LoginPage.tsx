import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/hooks/useAuth'
import { Card } from '@/components/common/Card'
import { Input } from '@/components/common/Input'
import { Button } from '@/components/common/Button'
import { logger } from '@/utils/logger'
import { getApiErrorMessage } from '@/utils/apiError'

/** Trang đăng nhập — username + password */
export const LoginPage = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { login } = useAuth()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ username?: string; password?: string; form?: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = (): boolean => {
    const newErrors: typeof errors = {}

    if (!username.trim()) {
      newErrors.username = t('common.required')
    }

    if (!password) {
      newErrors.password = t('common.required')
    } else if (password.length < 6) {
      newErrors.password = t('common.passwordMin')
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    setErrors({})

    try {
      await login({ username: username.trim(), password })
      logger.info('Đăng nhập thành công')
      navigate('/')
    } catch (error) {
      const errorCode = getApiErrorMessage(error, 'GENERIC')
      const message =
        errorCode === 'INVALID_CREDENTIALS'
          ? t('auth.invalidCredentials')
          : errorCode === 'GENERIC'
            ? t('auth.genericError')
            : errorCode

      setErrors({ form: message })
      logger.error('Đăng nhập thất bại', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card title={t('auth.loginTitle')} subtitle={t('auth.loginSubtitle')}>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {errors.form ? <div className="auth-form__alert">{errors.form}</div> : null}

        <Input
          label={t('common.username')}
          type="text"
          name="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          error={errors.username}
          autoComplete="username"
          placeholder="demo"
        />

        <Input
          label={t('common.password')}
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="current-password"
          placeholder="••••••"
        />

        <Button type="submit" fullWidth isLoading={isSubmitting}>
          {t('auth.loginButton')}
        </Button>

        <p className="auth-form__footer">
          {t('auth.noAccount')}{' '}
          <Link to="/register" className="auth-form__link">
            {t('auth.goRegister')}
          </Link>
        </p>
      </form>
    </Card>
  )
}
