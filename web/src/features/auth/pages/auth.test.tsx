import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react'
import { AxiosError } from 'axios'
import { MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, expect, it, vi } from 'vitest'

import { api } from '../../../services/api'
import { RequireAuth } from '../components/RequireAuth'
import { LoginPage } from './LoginPage'

function renderAt(path: string, session: object | null) {
  const client = new QueryClient()
  client.setQueryData(['session'], session)
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<p>Dashboard</p>} />
          <Route element={<RequireAuth roles={['ADMIN']} />}>
            <Route path="/users" element={<p>Admin users</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

afterEach(() => vi.restoreAllMocks())

it('sends signed out visitors to login', () => {
  renderAt('/users', null)
  expect(screen.getByText('Welcome back')).toBeInTheDocument()
})

it('keeps students out of admin pages', () => {
  renderAt('/users', { role: 'STUDENT' })
  expect(screen.getByText('Dashboard')).toBeInTheDocument()
})

it('shows the server error on bad login', async () => {
  const response = { status: 401, data: { detail: 'Wrong password' } }
  vi.spyOn(api, 'post').mockRejectedValue(
    new AxiosError('fail', '401', undefined, undefined, response as never),
  )
  renderAt('/login', null)
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'a@x.com' } })
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'nope' } })
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Wrong password')
})