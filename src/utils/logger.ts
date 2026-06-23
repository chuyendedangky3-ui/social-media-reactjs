type LogLevel = 'info' | 'warn' | 'error' | 'debug'

const formatMessage = (level: LogLevel, message: string, data?: unknown): string => {
  const timestamp = new Date().toISOString()
  const payload = data !== undefined ? ` | ${JSON.stringify(data)}` : ''
  return `[${timestamp}] [${level.toUpperCase()}] ${message}${payload}`
}

/** Utility ghi log chuẩn cho toàn ứng dụng */
export const logger = {
  info: (message: string, data?: unknown) => {
    console.info(formatMessage('info', message, data))
  },
  warn: (message: string, data?: unknown) => {
    console.warn(formatMessage('warn', message, data))
  },
  error: (message: string, data?: unknown) => {
    console.error(formatMessage('error', message, data))
  },
  debug: (message: string, data?: unknown) => {
    if (import.meta.env.DEV) {
      console.debug(formatMessage('debug', message, data))
    }
  },
}
