import { useTranslation } from 'react-i18next'

/** Biểu tượng tải dùng chung */
export const LoadingSpinner = () => {
  const { t } = useTranslation()

  return (
    <div className="loading-spinner" role="status" aria-live="polite">
      <div className="loading-spinner__circle" />
      <span className="loading-spinner__text">{t('common.loading')}</span>
    </div>
  )
}
