import { useMutation } from '@tanstack/react-query'
import type { FormEvent } from 'react'
import { Link } from 'react-router'

import { Button } from '../../../components/Button'
import { FormMessage } from '../../../components/FormMessage'
import { TextField } from '../../../components/TextField'
import { api } from '../../../services/api'
import { apiError } from '../../../services/apiError'

export function RegisterPage() {
  const register = useMutation({
    mutationFn: (body: object) => api.post('auth/register/', body),
  })

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    register.mutate(Object.fromEntries(new FormData(event.currentTarget)))
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <h1 className="text-2xl font-bold">Create student account</h1>
      <TextField label="Institution code" name="institution_code" required />
      <TextField label="First name" name="first_name" required />
      <TextField label="Last name" name="last_name" />
      <TextField label="Email" name="email" type="email" required />
      <TextField label="Password" name="password" type="password" minLength={8} required />
      <FormMessage
        error={register.error ? apiError(register.error) : undefined}
        success={register.isSuccess ? 'Registered. Wait for admin approval.' : undefined}
      />
      <Button type="submit" disabled={register.isPending || register.isSuccess}>Register</Button>
      <Link to="/login" className="block text-sm font-semibold text-primary">Back to sign in</Link>
    </form>
  )
}