import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { api } from '../../../services/api'
import { ManagePage } from './ManagePage'

function renderAs(role: string, path: string) {
  const client = new QueryClient()
  client.setQueryData(['session'], { role })
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/manage/:resource" element={<ManagePage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

beforeEach(() => {
  vi.spyOn(api, 'get').mockResolvedValue({ data: { results: [], next: null } })
})
afterEach(() => vi.restoreAllMocks())

it('moves a dean away from admin-only records', async () => {
  renderAs('DEAN', '/manage/departments')
  expect(await screen.findByRole('heading', { name: 'Courses' })).toBeInTheDocument()
  expect(screen.queryByRole('link', { name: 'Departments' })).not.toBeInTheDocument()
})

it('creates a department', async () => {
  const post = vi.spyOn(api, 'post').mockResolvedValue({ data: {} })
  renderAs('ADMIN', '/manage/departments')
  fireEvent.change(await screen.findByLabelText('Name'), { target: { value: 'Computer Science' } })
  fireEvent.change(screen.getByLabelText('Code'), { target: { value: 'CSE' } })
  fireEvent.click(screen.getByRole('button', { name: 'Add' }))
  await waitFor(() =>
    expect(post).toHaveBeenCalledWith('departments/', { name: 'Computer Science', code: 'CSE' }),
  )
})