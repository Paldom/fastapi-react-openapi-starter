// @ts-nocheck
import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { UsersPage } from './UsersPage'

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('UsersPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders register and login sections', () => {
    render(<UsersPage />, { wrapper: createWrapper() })

    expect(screen.getByRole('heading', { level: 1, name: /users/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /create user/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })

  it('creates a user and shows success feedback', async () => {
    const user = userEvent.setup()
    render(<UsersPage />, { wrapper: createWrapper() })

    const registerEmailInput = document.getElementById('register-email') as HTMLInputElement
    const registerPasswordInput = document.getElementById('register-password') as HTMLInputElement

    await user.type(registerEmailInput, 'new@example.com')
    await user.type(registerPasswordInput, 'SecurePass123')

    await user.click(screen.getByRole('button', { name: /create user/i }))

    await waitFor(() => {
      expect(screen.getByText('User created successfully.')).toBeInTheDocument()
    })
  })

  it('logs in and shows profile and user list', async () => {
    const user = userEvent.setup()
    render(<UsersPage />, { wrapper: createWrapper() })

    const loginEmailInput = document.getElementById('login-email') as HTMLInputElement
    const loginPasswordInput = document.getElementById('login-password') as HTMLInputElement

    await user.type(loginEmailInput, 'user@example.com')
    await user.type(loginPasswordInput, 'SecurePass123')

    await user.click(screen.getByRole('button', { name: /sign in/i }))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /sign out/i })).toBeInTheDocument()
    })

    await waitFor(() => {
      expect(screen.getByText(/Current user:/i)).toBeInTheDocument()
      expect(screen.getByText('user@example.com')).toBeInTheDocument()
    })

    await waitFor(() => {
      expect(screen.getByText('User list')).toBeInTheDocument()
      expect(screen.getAllByText('user@example.com').length).toBeGreaterThan(0)
    })
  })
})
