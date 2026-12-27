import { isAxiosError } from 'axios'

export function firstMessage(value: unknown): string | undefined {
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map(firstMessage).find(Boolean)
  if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      const message = firstMessage(item)
      if (!message) continue
      return ['detail', 'non_field_errors'].includes(key) ? message : `${key}: ${message}`
    }
  }
  return undefined
}

export function apiError(error: unknown): string {
  if (!isAxiosError(error)) return 'Something went wrong.'
  if (error.response?.status === 429) return 'Too many attempts. Try again in a minute.'
  const data = error.response?.data
  if (data && typeof data === 'object') {
    const message = firstMessage(data)
    if (message) return message
  }
  return 'Could not reach the server.'
}