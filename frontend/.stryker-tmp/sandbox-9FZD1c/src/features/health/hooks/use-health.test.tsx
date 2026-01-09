// @ts-nocheck
import { type ReactNode } from 'react'
import { describe, expect, it } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useHealthLiveQuery, useHealthReadyQuery } from './use-health'

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  })
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('useHealthLiveQuery', () => {
  it('fetches live health successfully', async () => {
    const { result } = renderHook(() => useHealthLiveQuery(), {
      wrapper: createWrapper(),
    })

    expect(result.current.isPending).toBe(true)

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data).toEqual({
      status: 'ok',
    })
  })
})

describe('useHealthReadyQuery', () => {
  it('fetches readiness successfully', async () => {
    const { result } = renderHook(() => useHealthReadyQuery(), {
      wrapper: createWrapper(),
    })

    expect(result.current.isPending).toBe(true)

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data).toEqual({
      status: 'ok',
    })
  })
})
