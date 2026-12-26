import { useQuery } from '@tanstack/react-query'

import { api } from '../../../services/api'

type Health = { status: string; database: string }

export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: async () => (await api.get<Health>('health/')).data,
  })
}