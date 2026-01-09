// @ts-nocheck
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { HttpResponse, http } from 'msw'
import { server } from '@/mocks/server'
import type { TodoRead, TodosPage } from '@/shared/api/generated/models'
import { useTodosDeleteMutation, useTodosUpdateMutation } from './use-todos'

const baseTodo: TodoRead = {
  id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  user_id: '11111111-1111-1111-1111-111111111111',
  description: 'Original todo',
  is_completed: false,
  created_at: '2025-01-01T00:00:00Z',
  updated_at: '2025-01-01T00:00:00Z',
}

const otherTodo: TodoRead = {
  id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
  user_id: '11111111-1111-1111-1111-111111111111',
  description: 'Another todo',
  is_completed: true,
  created_at: '2025-01-02T00:00:00Z',
  updated_at: '2025-01-02T00:00:00Z',
}

const basePage: TodosPage = {
  items: [baseTodo, otherTodo],
  total: 2,
  limit: 100,
  offset: 0,
}
const listQueryKey = ['/todos', { limit: 100, offset: 0 }] as const

function createWrapper(queryClient: QueryClient) {
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('useTodosUpdateMutation', () => {
  it('optimistically updates the cached todo list', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    })
    queryClient.setQueryData(listQueryKey, basePage)

    const { result } = renderHook(() => useTodosUpdateMutation(), {
      wrapper: createWrapper(queryClient),
    })

    result.current.mutate(baseTodo.id, {
      description: 'Updated todo',
      is_completed: true,
    })

    await waitFor(() => {
      const data = queryClient.getQueryData<TodosPage>(listQueryKey)
      expect(data?.items[0].description).toBe('Updated todo')
      expect(data?.items[0].is_completed).toBe(true)
      expect(data?.items[1].description).toBe(otherTodo.description)
    })
  })

  it('rolls back optimistic updates when the request fails', async () => {
    server.use(http.patch('/api/todos/:todoId', () => new HttpResponse(null, { status: 500 })))

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    })
    queryClient.setQueryData(listQueryKey, basePage)

    const { result } = renderHook(() => useTodosUpdateMutation(), {
      wrapper: createWrapper(queryClient),
    })

    result.current.mutate(baseTodo.id, { is_completed: true })

    await waitFor(() => expect(result.current.isError).toBe(true))

    const data = queryClient.getQueryData<TodosPage>(listQueryKey)
    expect(data?.items[0].is_completed).toBe(false)
  })
})

describe('useTodosDeleteMutation', () => {
  it('optimistically removes todos and updates totals', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    })
    queryClient.setQueryData(listQueryKey, basePage)

    const { result } = renderHook(() => useTodosDeleteMutation(), {
      wrapper: createWrapper(queryClient),
    })

    result.current.mutate(baseTodo.id)

    await waitFor(() => {
      const data = queryClient.getQueryData<TodosPage>(listQueryKey)
      expect(data?.items).toHaveLength(1)
      expect(data?.items[0].id).toBe(otherTodo.id)
      expect(data?.total).toBe(1)
    })
  })

  it('restores cached data when delete fails', async () => {
    server.use(http.delete('/api/todos/:todoId', () => new HttpResponse(null, { status: 500 })))

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    })
    queryClient.setQueryData(listQueryKey, basePage)

    const { result } = renderHook(() => useTodosDeleteMutation(), {
      wrapper: createWrapper(queryClient),
    })

    result.current.mutate(baseTodo.id)

    await waitFor(() => expect(result.current.isError).toBe(true))

    const data = queryClient.getQueryData<TodosPage>(listQueryKey)
    expect(data?.items).toHaveLength(2)
    expect(data?.items[0].id).toBe(baseTodo.id)
    expect(data?.total).toBe(2)
  })
})
