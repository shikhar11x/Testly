import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

import { api } from '../../../services/api'
import { MyClasses } from './MyClasses'

it('shows classes with their subjects', async () => {
  vi.spyOn(api, 'get').mockResolvedValue({
    data: [
      {
        id: '1',
        course: 'B.Tech CSE',
        session: '2026-27',
        semester: 7,
        section: 'C',
        subjects: [{ id: '2', name: 'DevOps', code: 'D' }],
      },
    ],
  })
  render(
    <QueryClientProvider client={new QueryClient()}>
      <MyClasses />
    </QueryClientProvider>,
  )
  expect(await screen.findByText('B.Tech CSE')).toBeInTheDocument()
  expect(screen.getByText('DevOps')).toBeInTheDocument()
})