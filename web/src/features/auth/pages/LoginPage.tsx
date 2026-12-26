import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { FormEvent } from 'react'
import { Link } from 'react-router'

import { Button } from '../../../components/Button'
import { FormMessage } from '../../../components/FormMessage'
import { TextField } from '../../../components/TextField'
import { apiError } from '../../../services/apiError'
import { login } from '../api/auth'
import { DevLogin } from '../components/DevLogin'

export function LoginPage() {
  const client = useQueryClient()
  const signIn = useMutation({
    mutationFn: login,
    onSuccess: (user) => client.setQueryData(['session'], user),
  })

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    signIn.mutate(Object.fromEntries(form) as Record<string, string>)
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <h1 className="text-2xl font-bold">Welcome back</h1>
      <TextField label="Email" name="email" type="email" autoComplete="email" required />
      <TextField label="Password" name="password" type="password" autoComplete="current-password" required />
      <FormMessage error={signIn.error ? apiError(signIn.error) : undefined} />
      <Button type="submit" disabled={signIn.isPending}>Sign in</Button>
      <p className="flex justify-between text-sm font-semibold text-primary">
        <Link to="/forgot-password">Forgot password?</Link>
        <Link to="/register">Create account</Link>
      </p>
      {import.meta.env.DEV && (
        <DevLogin busy={signIn.isPending} onPick={(body) => signIn.mutate(body)} />
      )}
    </form>
  )
}