// @ts-nocheck
import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { HttpResponse, http } from 'msw'
import { server } from '@/mocks/server'
import {
  getTodosCreateMockHandler,
  getTodosListMockHandler,
} from '@/shared/api/generated/todos/todos.msw'
import type { TodoCreate, TodoRead } from '@/shared/api/generated/models'
import { TodosPage } from './TodosPage'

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

describe('TodosPage', () => {
  beforeEach(() => {
    server.resetHandlers()
  })

  it('shows empty state when there are no todos', async () => {
    render(<TodosPage />, { wrapper: createWrapper() })

    expect(
      await screen.findByText('No todos yet')
    ).toBeInTheDocument()
  })

  it('renders todos in the order they are returned', async () => {
    const todos: TodoRead[] = [
      {
        id: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
        user_id: '11111111-1111-1111-1111-111111111111',
        description: 'First task',
        is_completed: false,
        created_at: '2025-01-01T00:00:00Z',
        updated_at: '2025-01-01T00:00:00Z',
      },
      {
        id: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
        user_id: '11111111-1111-1111-1111-111111111111',
        description: 'Second task',
        is_completed: false,
        created_at: '2025-01-02T00:00:00Z',
        updated_at: '2025-01-02T00:00:00Z',
      },
    ]

    server.use(
      getTodosListMockHandler(() => ({
        items: todos,
        total: todos.length,
        limit: 100,
        offset: 0,
      }))
    )

    render(<TodosPage />, { wrapper: createWrapper() })

    const first = await screen.findByText('First task')
    const second = await screen.findByText('Second task')

    expect(
      first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
  })

  it('creates a todo and renders it in the list', async () => {
    const todos: TodoRead[] = []
    server.use(
      getTodosListMockHandler(() => ({
        items: todos,
        total: todos.length,
        limit: 100,
        offset: 0,
      })),
      getTodosCreateMockHandler(async (info) => {
        const body = (await info.request.json()) as TodoCreate
        const newTodo: TodoRead = {
          id: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
          user_id: '11111111-1111-1111-1111-111111111111',
          description: body.description,
          is_completed: false,
          created_at: '2025-01-01T00:00:00Z',
          updated_at: '2025-01-01T00:00:00Z',
        }
        todos.push(newTodo)
        return newTodo
      })
    )

    const user = userEvent.setup()
    render(<TodosPage />, { wrapper: createWrapper() })

    const input = await screen.findByLabelText(/task description/i)
    await user.type(input, 'Ship the release 🚀')
    await user.click(screen.getByRole('button', { name: /add todo/i }))

    await waitFor(() => {
      expect(screen.getByText('Ship the release 🚀')).toBeInTheDocument()
    })
  })

  it('shows list error and retries when the network recovers', async () => {
    const todos: TodoRead[] = [
      {
        id: 'ffffffff-ffff-ffff-ffff-ffffffffffff',
        user_id: '11111111-1111-1111-1111-111111111111',
        description: 'Recovered task',
        is_completed: false,
        created_at: '2025-01-03T00:00:00Z',
        updated_at: '2025-01-03T00:00:00Z',
      },
    ]
    let shouldFail = true

    server.use(
      http.get('/api/todos', () => {
        if (shouldFail) {
          return new HttpResponse(null, { status: 500 })
        }
        return new HttpResponse(
          JSON.stringify({
            items: todos,
            total: todos.length,
            limit: 100,
            offset: 0,
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        )
      })
    )

    const user = userEvent.setup()
    render(<TodosPage />, { wrapper: createWrapper() })

    expect(
      await screen.findByText('Unable to load todos.')
    ).toBeInTheDocument()

    shouldFail = false
    await user.click(screen.getByRole('button', { name: /retry/i }))

    expect(await screen.findByText('Recovered task')).toBeInTheDocument()
  })
})
