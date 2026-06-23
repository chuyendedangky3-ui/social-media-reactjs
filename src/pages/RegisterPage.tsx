import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/hooks/useAuth'
import { Card } from '@/components/common/Card'
import { Input } from '@/components/common/Input'
import { Button } from '@/components/common/Button'
import { logger } from '@/utils/logger'

/** Trang đăng ký */
export const RegisterPage = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { register } = useAuth()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<{
    name?: string
    email?: string
    password?: string
    confirmPassword?: string
    form?: string
  }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = (): boolean => {
    const newErrors: typeof errors = {}

    if (!name.trim()) {
      newErrors.name = t('common.required')
    }

    if (!email.trim()) {
      newErrors.email = t('common.required')
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = t('common.invalidEmail')
    }

    if (!password) {
      newErrors.password = t('common.required')
    } else if (password.length < 6) {
      newErrors.password = t('common.passwordMin')
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = t('common.required')
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = t('common.passwordMismatch')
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
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
        confirmPassword,
      })
      logger.info('Đăng ký thành công')
      navigate('/')
    } catch (error) {
      const message =
        error instanceof Error && error.message === 'EMAIL_EXISTS'
          ? t('auth.emailExists')
          : t('auth.genericError')
      setErrors({ form: message })
      logger.error('Đăng ký thất bại', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card title={t('auth.registerTitle')} subtitle={t('auth.registerSubtitle')}>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {errors.form ? <div className="auth-form__alert">{errors.form}</div> : null}

        <Input
          label={t('common.name')}
          type="text"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
          autoComplete="name"
        />

        <Input
          label={t('common.email')}
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          autoComplete="email"
        />

        <Input
          label={t('common.password')}
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="new-password"
        />

        <Input
          label={t('common.confirmPassword')}
          type="password"
          name="confirmPassword"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        <Button type="submit" fullWidth isLoading={isSubmitting}>
          {t('auth.registerButton')}
        </Button>

        <p className="auth-form__footer">
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="auth-form__link">
            {t('auth.goLogin')}
          </Link>
        </p>
      </form>
    </Card>
  )
}
