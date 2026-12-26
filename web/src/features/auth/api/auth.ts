import { isAxiosError } from 'axios'

import { api, refreshSession, setAccessToken } from '../../../services/api'
import type { User } from '../../../types/user'

export async function fetchSession(): Promise<User | null> {
  try {
    await refreshSession()
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 401) return null
    throw error
  }
  return (await api.get<User>('me/')).data
}

export async function login(body: Record<string, string>) {
  const { data } = await api.post<{ access: string; user: User }>('auth/web/login/', body)
  setAccessToken(data.access)
  return data.user
}

export async function logout() {
  await api.post('auth/web/logout/')
  setAccessToken(null)
}