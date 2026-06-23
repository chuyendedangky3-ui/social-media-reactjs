/** Field error từ validation BE */
export interface ApiFieldError {
  field: string
  rejectedValue?: unknown
  message: string
}

/** Wrapper response chuẩn từ backend */
export interface ApiResponse<T> {
  success: boolean
  data?: T
  code?: string
  message?: string
  errors?: ApiFieldError[]
  timestamp?: string
}
