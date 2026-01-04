// @ts-nocheck
import { describe, expect, it } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { HealthPage } from './HealthPage'

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  })
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('HealthPage', () => {
  it('shows loading state initially', () => {
    render(<HealthPage />, { wrapper: createWrapper() })
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('displays live and ready status', async () => {
    render(<HealthPage />, { wrapper: createWrapper() })

    await waitFor(
      () => {
        expect(screen.getByText('System health')).toBeInTheDocument()
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument()
      },
      { timeout: 3000 }
    )

    expect(screen.getByText('Live')).toBeInTheDocument()
    expect(screen.getByText('Ready')).toBeInTheDocument()
    expect(screen.getAllByText('OK')).toHaveLength(2)
  })
})
