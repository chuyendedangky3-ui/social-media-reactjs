import { useTranslation } from 'react-i18next'

/** Footer dùng chung */
export const Footer = () => {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>{t('footer.copyright', { year })}</p>
      </div>
    </footer>
  )
}
