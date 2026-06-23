import axios from 'axios'

/** Lấy message lỗi từ response API hoặc Error */
export const getApiErrorMessage = (error: unknown, fallback: string): string => {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as
      | { message?: string; code?: string; error?: string }
      | undefined

    if (data?.code === 'CMN_005') return 'INVALID_CREDENTIALS'
    if (data?.message) return data.message
    if (data?.error) return data.error
    if (error.response?.status === 401) return 'INVALID_CREDENTIALS'
  }

  if (error instanceof Error) {
    if (error.message === 'INVALID_CREDENTIALS') return 'INVALID_CREDENTIALS'
    if (error.message === 'USERNAME_EXISTS') return 'USERNAME_EXISTS'
  }

  return fallback
}
