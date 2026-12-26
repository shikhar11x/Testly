import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { FormEvent } from 'react'

import { Button } from '../../../components/Button'
import { FormMessage } from '../../../components/FormMessage'
import { TextField } from '../../../components/TextField'
import { api } from '../../../services/api'
import { apiError } from '../../../services/apiError'

export function CreateUserForm() {
  const client = useQueryClient()
  const create = useMutation({
    mutationFn: (body: object) => api.post('users/', body),
    onSuccess: () => client.invalidateQueries({ queryKey: ['users'] }),
  })

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    create.mutate(Object.fromEntries(new FormData(form)), { onSuccess: () => form.reset() })
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-3xl border border-line bg-card p-6 shadow-xl">
      <h2 className="text-lg font-bold">Add user</h2>
      <TextField label="First name" name="first_name" required />
      <TextField label="Last name" name="last_name" />
      <TextField label="Email" name="email" type="email" required />
      <TextField label="Temporary password" name="password" type="password" minLength={8} autoComplete="new-password" required />
      <label className="block text-sm font-semibold">
        Role
        <select name="role" className="mt-1 w-full rounded-xl border border-line bg-bg px-4 py-3">
          <option value="STUDENT">Student</option>
          <option value="TEACHER">Teacher</option>
          <option value="DEAN">Dean</option>
          <option value="ADMIN">Admin</option>
        </select>
      </label>
      <FormMessage
        error={create.error ? apiError(create.error) : undefined}
        success={create.isSuccess ? 'User created.' : undefined}
      />
      <Button type="submit" disabled={create.isPending}>Create</Button>
    </form>
  )
}