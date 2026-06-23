import type { InputHTMLAttributes, ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  hint?: ReactNode
}

/** Ô nhập dùng chung */
export const Input = ({
  label,
  error,
  hint,
  id,
  className = '',
  ...props
}: InputProps) => {
  const inputId = id ?? props.name

  return (
    <div className={`form-field ${error ? 'form-field--error' : ''} ${className}`}>
      <label htmlFor={inputId} className="form-field__label">
        {label}
      </label>
      <input id={inputId} className="form-field__input" aria-invalid={!!error} {...props} />
      {error ? <p className="form-field__error">{error}</p> : null}
      {!error && hint ? <p className="form-field__hint">{hint}</p> : null}
    </div>
  )
}
