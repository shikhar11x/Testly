import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'

const options = {
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1/',
  timeout: 8000,
  withCredentials: true,
  headers: { 'X-Testly-Client': 'web' },
}

export const api = axios.create(options)
const plain = axios.create(options)
const retried = new WeakSet<InternalAxiosRequestConfig>()

let access: string | null = null
let pending: Promise<string> | null = null

export function setAccessToken(token: string | null) {
  access = token
}

async function requestRefresh() {
  const { data } = await plain.post<{ access: string }>('auth/web/refresh/')
  access = data.access
  return data.access
}

export function refreshSession() {
  pending ??= (
    navigator.locks
      ? navigator.locks.request('testly-refresh', requestRefresh)
      : requestRefresh()
  ).finally(() => {
    pending = null
  })
  return pending
}

api.interceptors.request.use((config) => {
  if (access && !config.url?.startsWith('auth/')) {
    config.headers.Authorization = `Bearer ${access}`
  }
  return config
})

api.interceptors.response.use(undefined, async (error: AxiosError) => {
  const config = error.config
  if (
    error.response?.status !== 401 ||
    !config ||
    config.url?.startsWith('auth/') ||
    retried.has(config)
  ) {
    throw error
  }
  retried.add(config)
  try {
    await refreshSession()
  } catch (refreshError) {
    if (axios.isAxiosError(refreshError) && refreshError.response?.status === 401) {
      access = null
      window.dispatchEvent(new Event('testly:expired'))
    }
    throw refreshError
  }
  return api(config)
})