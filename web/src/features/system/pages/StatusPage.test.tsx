import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { api } from '../../../services/api'
import { StatusPage } from './StatusPage'

function renderPage() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  render(
    <QueryClientProvider client={client}>
      <StatusPage />
    </QueryClientProvider>,
  )
}

describe('StatusPage', () => {
  afterEach(() => vi.restoreAllMocks())

  it('shows healthy services', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: { status: 'ok', database: 'ok' } })
    renderPage()
    expect(await screen.findAllByText('Operational')).toHaveLength(2)
  })

  it('offers retry on failure', async () => {
    vi.spyOn(api, 'get').mockRejectedValue(new Error('offline'))
    renderPage()
    expect(await screen.findByRole('button', { name: 'Retry' })).toBeInTheDocument()
  })
})