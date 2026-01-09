// @ts-nocheck
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TodoForm } from './TodoForm'

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('TodoForm', () => {
  it('shows a validation error when description is empty', async () => {
    const user = userEvent.setup()
    render(<TodoForm />, { wrapper: createWrapper() })

    await user.click(screen.getByRole('button', { name: /add todo/i }))

    expect(
      await screen.findByText('Enter a todo description.')
    ).toBeInTheDocument()
  })

  it('shows a validation error when description exceeds 500 characters', async () => {
    const user = userEvent.setup()
    render(<TodoForm />, { wrapper: createWrapper() })

    const input = screen.getByLabelText(/task description/i)
    fireEvent.change(input, { target: { value: 'a'.repeat(501) } })

    await user.click(screen.getByRole('button', { name: /add todo/i }))

    expect(
      await screen.findByText('Keep todos under 500 characters.')
    ).toBeInTheDocument()
  })
})
