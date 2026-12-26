import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { api } from '../../../services/api'
import type { User } from '../../../types/user'
import { CreateUserForm } from '../components/CreateUserForm'
import { UserRow } from '../components/UserRow'

type Page = { results: User[]; next: string | null; previous: string | null }

export function UsersPage() {
  const [pending, setPending] = useState(true)
  const [page, setPage] = useState(1)
  const users = useQuery({
    queryKey: ['users', pending, page],
    queryFn: async () => {
      const params = { page, status: pending ? 'pending' : undefined }
      return (await api.get<Page>('users/', { params })).data
    },
  })

  return (
    <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold">Users</h1>
        <label className="flex gap-2">
          <input
            type="checkbox"
            checked={pending}
            onChange={(event) => {
              setPending(event.target.checked)
              setPage(1)
            }}
          />
          Pending approval only
        </label>
        {users.isPending && <p role="status">Loading…</p>}
        {users.isError && <p role="alert">Could not load users.</p>}
        {users.data?.results.length === 0 && <p className="text-muted">No users here.</p>}
        <ul className="space-y-3">
          {users.data?.results.map((user) => <UserRow key={user.id} user={user} />)}
        </ul>
        <div className="flex gap-4 font-semibold text-primary">
          {(users.data?.previous || page > 1) && (
            <button type="button" onClick={() => setPage(page - 1)}>Previous</button>
          )}
          {users.data?.next && (
            <button type="button" onClick={() => setPage(page + 1)}>Next</button>
          )}
        </div>
      </section>
      <CreateUserForm />
    </div>
  )
}