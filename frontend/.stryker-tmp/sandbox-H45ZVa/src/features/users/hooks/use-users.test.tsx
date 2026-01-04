// @ts-nocheck
import { type ReactNode } from 'react'
import { describe, expect, it } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useAuthTokenMutation, useUsersCreateMutation, useUsersListQuery } from './use-users'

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

describe('useUsersListQuery', () => {
  it('fetches users successfully', async () => {
    const { result } = renderHook(() => useUsersListQuery(), {
      wrapper: createWrapper(),
    })

    expect(result.current.isPending).toBe(true)

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data).toEqual({
      items: [
        {
          id: '11111111-1111-1111-1111-111111111111',
          email: 'user@example.com',
          created_at: '2025-01-01T00:00:00Z',
          updated_at: '2025-01-01T00:00:00Z',
        },
      ],
      limit: 100,
      offset: 0,
      total: 1,
    })
  })
})

describe('useUsersCreateMutation', () => {
  it('creates a user successfully', async () => {
    const { result } = renderHook(() => useUsersCreateMutation(), {
      wrapper: createWrapper(),
    })

    const newUser = {
      email: 'created@example.com',
      password: 'SecurePass123',
    }

    result.current.mutate(newUser)

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data).toEqual({
      id: '22222222-2222-2222-2222-222222222222',
      email: 'created@example.com',
      created_at: '2025-01-01T00:00:00Z',
      updated_at: '2025-01-01T00:00:00Z',
    })
  })
})

describe('useAuthTokenMutation', () => {
  it('returns an access token', async () => {
    const { result } = renderHook(() => useAuthTokenMutation(), {
      wrapper: createWrapper(),
    })

    result.current.mutate({
      username: 'user@example.com',
      password: 'SecurePass123',
    })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data).toEqual({
      access_token: 'test-token',
      token_type: 'bearer',
    })
  })
})
