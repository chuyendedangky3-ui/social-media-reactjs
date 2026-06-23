import type { ReactNode } from 'react'

interface CardProps {
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
}

/** Thẻ card dùng chung cho form và nội dung */
export const Card = ({ title, subtitle, children, className = '' }: CardProps) => {
  return (
    <div className={`card ${className}`}>
      {(title || subtitle) && (
        <div className="card__header">
          {title ? <h2 className="card__title">{title}</h2> : null}
          {subtitle ? <p className="card__subtitle">{subtitle}</p> : null}
        </div>
      )}
      <div className="card__body">{children}</div>
    </div>
  )
}
