import { useQuery } from '@tanstack/react-query'

import { api } from '../../../services/api'
import { fetchAll } from '../../academics/api/academics'
import type { Named } from '../types'

export function useNamed(path: string, params: Record<string, string> = {}, enabled = true) {
  return useQuery({
    queryKey: ['qb', path, params],
    queryFn: async () => (await fetchAll(path, params)) as unknown as Named[],
    enabled,
  })
}

export function saveQuestion(body: object, id?: string) {
  return id ? api.put(`questions/${id}/`, body) : api.post('questions/', body)
}