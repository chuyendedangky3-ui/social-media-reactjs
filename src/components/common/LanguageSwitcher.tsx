import { useTranslation } from 'react-i18next'

/** Chuyển đổi ngôn ngữ vi/en */
export const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation()

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'vi' ? 'en' : 'vi'
    i18n.changeLanguage(nextLang)
  }

  return (
    <button
      type="button"
      className="lang-switcher"
      onClick={toggleLanguage}
      aria-label={t('common.language')}
    >
      {i18n.language === 'vi' ? 'EN' : 'VI'}
    </button>
  )
}
