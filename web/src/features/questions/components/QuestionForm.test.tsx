import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, it, vi } from 'vitest'

import { api } from '../../../services/api'
import { QuestionForm } from './QuestionForm'

it('shows test cases for coding questions', () => {
  vi.spyOn(api, 'get').mockResolvedValue({ data: { results: [], next: null } })
  render(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter>
        <QuestionForm subjects={[{ id: 's1', name: 'AI' }]} />
      </MemoryRouter>
    </QueryClientProvider>,
  )
  fireEvent.change(screen.getByLabelText('Type'), { target: { value: 'CODING' } })
  expect(screen.getByRole('heading', { name: 'Test cases' })).toBeInTheDocument()
})