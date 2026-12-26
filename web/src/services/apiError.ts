import { isAxiosError } from 'axios'

export function apiError(error: unknown): string {
  if (!isAxiosError(error)) return 'Something went wrong.'
  if (error.response?.status === 429) return 'Too many attempts. Try again in a minute.'
  const data = error.response?.data as Record<string, unknown> | undefined
  if (data && typeof data === 'object') {
    const value = data.detail ?? Object.values(data)[0]
    if (value) return String(Array.isArray(value) ? value[0] : value)
  }
  return 'Could not reach the server.'
}