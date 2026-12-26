import { useMutation } from '@tanstack/react-query'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router'

import { Button } from '../../../components/Button'
import { FormMessage } from '../../../components/FormMessage'
import { TextField } from '../../../components/TextField'
import { api } from '../../../services/api'
import { apiError } from '../../../services/apiError'

export function ResetPasswordPage() {
  const [params] = useSearchParams()
  const reset = useMutation({
    mutationFn: (password: string) =>
      api.post('auth/password/reset/', {
        uid: params.get('uid'),
        token: params.get('token'),
        password,
      }),
  })

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    reset.mutate(String(new FormData(event.currentTarget).get('password')))
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <h1 className="text-2xl font-bold">Set a new password</h1>
      <TextField label="New password" name="password" type="password" minLength={8} required />
      <FormMessage
        error={reset.error ? apiError(reset.error) : undefined}
        success={reset.isSuccess ? 'Password updated.' : undefined}
      />
      <Button type="submit" disabled={reset.isPending || reset.isSuccess}>Update password</Button>
      <Link to="/login" className="block text-sm font-semibold text-primary">Go to sign in</Link>
    </form>
  )
}