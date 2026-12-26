import { api } from '../../../services/api'
import type { Row } from '../types'

export async function fetchAll(path: string, params: Record<string, string> = {}) {
  const rows: Row[] = []
  for (let page = 1; ; page += 1) {
    const { data } = await api.get<{ results: Row[]; next: string | null }>(`${path}/`, {
      params: { ...params, page },
    })
    rows.push(...data.results)
    if (!data.next) return rows
  }
}

export function saveRow(path: string, body: Record<string, string>, id?: string) {
  return id ? api.patch(`${path}/${id}/`, body) : api.post(`${path}/`, body)
}

export function deleteRow(path: string, id: string) {
  return api.delete(`${path}/${id}/`)
}