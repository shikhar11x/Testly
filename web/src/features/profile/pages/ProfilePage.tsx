import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { FormEvent } from 'react'

import { Button } from '../../../components/Button'
import { FormMessage } from '../../../components/FormMessage'
import { TextField } from '../../../components/TextField'
import { api } from '../../../services/api'
import { apiError } from '../../../services/apiError'
import type { User } from '../../../types/user'
import { useSession } from '../../auth/hooks/useSession'

export function ProfilePage() {
  const { data: user } = useSession()
  const client = useQueryClient()
  const save = useMutation({
    mutationFn: async (body: object) => (await api.patch<User>('me/', body)).data,
    onSuccess: (updated) => client.setQueryData(['session'], updated),
  })

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    save.mutate(Object.fromEntries(new FormData(event.currentTarget)))
  }

  return (
    <form onSubmit={submit} className="rise mx-auto max-w-md space-y-4 rounded-3xl border border-line bg-card p-8 shadow-xl">
      <h1 className="text-2xl font-bold">Profile</h1>
      <p className="text-muted">{user?.email}</p>
      <TextField label="First name" name="first_name" defaultValue={user?.first_name} required />
      <TextField label="Last name" name="last_name" defaultValue={user?.last_name} />
      <TextField label="Phone" name="phone" defaultValue={user?.phone} maxLength={15} />
      <FormMessage
        error={save.error ? apiError(save.error) : undefined}
        success={save.isSuccess ? 'Profile saved.' : undefined}
      />
      <Button type="submit" disabled={save.isPending}>Save</Button>
    </form>
  )
}