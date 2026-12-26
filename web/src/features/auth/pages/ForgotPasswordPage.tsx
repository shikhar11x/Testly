import { useMutation } from '@tanstack/react-query'
import type { FormEvent } from 'react'
import { Link } from 'react-router'

import { Button } from '../../../components/Button'
import { FormMessage } from '../../../components/FormMessage'
import { TextField } from '../../../components/TextField'
import { api } from '../../../services/api'
import { apiError } from '../../../services/apiError'

export function ForgotPasswordPage() {
  const forgot = useMutation({
    mutationFn: (body: object) => api.post('auth/password/forgot/', body),
  })

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    forgot.mutate(Object.fromEntries(new FormData(event.currentTarget)))
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <h1 className="text-2xl font-bold">Forgot password</h1>
      <TextField label="Email" name="email" type="email" required />
      <FormMessage
        error={forgot.error ? apiError(forgot.error) : undefined}
        success={forgot.isSuccess ? 'If the account exists, a reset link was sent.' : undefined}
      />
      <Button type="submit" disabled={forgot.isPending}>Send reset link</Button>
      <Link to="/login" className="block text-sm font-semibold text-primary">Back to sign in</Link>
    </form>
  )
}