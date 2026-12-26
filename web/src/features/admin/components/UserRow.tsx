import { useMutation, useQueryClient } from '@tanstack/react-query'

import { api } from '../../../services/api'
import type { User } from '../../../types/user'

export function UserRow({ user }: { user: User }) {
  const client = useQueryClient()
  const approve = useMutation({
    mutationFn: () => api.post(`users/${user.id}/approve/`),
    onSuccess: () => client.invalidateQueries({ queryKey: ['users'] }),
  })

  return (
    <li className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-card p-4 shadow">
      <span className="mr-auto">
        <strong>{user.first_name} {user.last_name}</strong>
        <span className="block text-sm text-muted">{user.email} · {user.role}</span>
      </span>
      {user.status === 'PENDING' ? (
        <button
          type="button"
          onClick={() => approve.mutate()}
          disabled={approve.isPending}
          className="rounded-xl bg-primary px-4 py-2 font-semibold text-white"
        >
          Approve
        </button>
      ) : (
        <span className="text-sm font-bold text-emerald-500">Active</span>
      )}
      {approve.isError && <span role="alert" className="text-sm text-red-500">Approval failed</span>}
    </li>
  )
}