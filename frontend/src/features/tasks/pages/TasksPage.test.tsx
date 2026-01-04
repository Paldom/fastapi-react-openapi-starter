import { describe, expect, it } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { http, HttpResponse } from 'msw'
import { TasksPage } from './TasksPage'
import { server } from '@/mocks/server'

type Task = {
  id: string
  description: string
  completed: boolean
}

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

function setupTasksHandlers(initialTasks: Task[] = []) {
  let tasks = [...initialTasks]

  server.use(
    http.get('/api/tasks', () => {
      return HttpResponse.json(tasks)
    }),
    http.post('/api/tasks', async ({ request }) => {
      const body = (await request.json()) as { description: string }
      const newTask: Task = {
        id: `task-${tasks.length + 1}`,
        description: body.description.trim(),
        completed: false,
      }
      tasks = [...tasks, newTask]
      return HttpResponse.json(newTask, { status: 201 })
    }),
    http.patch('/api/tasks/:taskId', async ({ params, request }) => {
      const body = (await request.json()) as { completed: boolean }
      const taskId = params.taskId as string
      tasks = tasks.map((task) =>
        task.id === taskId ? { ...task, completed: body.completed } : task
      )
      const updatedTask = tasks.find((task) => task.id === taskId)
      if (!updatedTask) {
        return new HttpResponse(null, { status: 404 })
      }
      return HttpResponse.json(updatedTask)
    }),
    http.delete('/api/tasks/:taskId', ({ params }) => {
      const taskId = params.taskId as string
      tasks = tasks.filter((task) => task.id !== taskId)
      return new HttpResponse(null, { status: 204 })
    })
  )
}

describe('TasksPage', () => {
  it('shows empty state and prevents empty submissions', async () => {
    setupTasksHandlers()
    render(<TasksPage />, { wrapper: createWrapper() })

    expect(
      await screen.findByText(/no tasks yet!/i)
    ).toBeInTheDocument()

    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /add task/i }))

    expect(
      screen.getByText(/task description cannot be empty/i)
    ).toBeInTheDocument()
  })

  it('adds, completes, and deletes tasks', async () => {
    setupTasksHandlers([
      { id: 'task-1', description: 'Walk the dog', completed: false },
    ])

    render(<TasksPage />, { wrapper: createWrapper() })

    expect(await screen.findByText('Walk the dog')).toBeInTheDocument()

    const user = userEvent.setup()
    const input = screen.getByLabelText(/task description/i)
    await user.type(input, 'Buy groceries')
    await user.click(screen.getByRole('button', { name: /add task/i }))

    expect(await screen.findByText('Buy groceries')).toBeInTheDocument()

    const toggle = screen.getByRole('checkbox', {
      name: /toggle completion for walk the dog/i,
    })
    await user.click(toggle)

    await waitFor(() => {
      expect(screen.getByText('Walk the dog')).toHaveClass('line-through')
    })

    await user.click(
      screen.getByRole('button', { name: /delete walk the dog/i })
    )

    await waitFor(() => {
      expect(screen.queryByText('Walk the dog')).not.toBeInTheDocument()
    })
  })

  it('renders tasks in the order returned by the API', async () => {
    setupTasksHandlers([
      { id: 'task-1', description: 'First task', completed: false },
      { id: 'task-2', description: 'Second task', completed: false },
      { id: 'task-3', description: 'Third task', completed: true },
    ])

    render(<TasksPage />, { wrapper: createWrapper() })

    const items = await screen.findAllByRole('listitem')
    expect(items).toHaveLength(3)
    expect(within(items[0]).getByText('First task')).toBeInTheDocument()
    expect(within(items[1]).getByText('Second task')).toBeInTheDocument()
    expect(within(items[2]).getByText('Third task')).toBeInTheDocument()
  })

  it('trims whitespace before creating tasks', async () => {
    let receivedDescription = ''
    const tasks: Task[] = []

    server.use(
      http.get('/api/tasks', () => {
        return HttpResponse.json(tasks)
      }),
      http.post('/api/tasks', async ({ request }) => {
        const body = (await request.json()) as { description: string }
        receivedDescription = body.description
        const newTask: Task = {
          id: `task-${tasks.length + 1}`,
          description: body.description,
          completed: false,
        }
        tasks.push(newTask)
        return HttpResponse.json(newTask, { status: 201 })
      })
    )

    render(<TasksPage />, { wrapper: createWrapper() })

    const user = userEvent.setup()
    const input = screen.getByLabelText(/task description/i)
    await user.type(input, '  Buy groceries  ')
    await user.click(screen.getByRole('button', { name: /add task/i }))

    await waitFor(() => {
      expect(receivedDescription).toBe('Buy groceries')
    })

    expect(await screen.findByText('Buy groceries')).toBeInTheDocument()
  })

  it('shows load error and retries successfully', async () => {
    const tasks: Task[] = [
      { id: 'task-1', description: 'Walk the dog', completed: false },
    ]
    let shouldError = true

    server.use(
      http.get('/api/tasks', () => {
        if (shouldError) {
          shouldError = false
          return new HttpResponse(null, { status: 500 })
        }
        return HttpResponse.json(tasks)
      })
    )

    render(<TasksPage />, { wrapper: createWrapper() })

    expect(
      await screen.findByText(/failed to load tasks/i)
    ).toBeInTheDocument()

    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /retry/i }))

    expect(await screen.findByText('Walk the dog')).toBeInTheDocument()

    await waitFor(() => {
      expect(
        screen.queryByText(/failed to load tasks/i)
      ).not.toBeInTheDocument()
    })
  })

  it('shows create error and allows dismiss', async () => {
    server.use(
      http.get('/api/tasks', () => {
        return HttpResponse.json([])
      }),
      http.post('/api/tasks', () => {
        return new HttpResponse(null, { status: 500 })
      })
    )

    render(<TasksPage />, { wrapper: createWrapper() })

    expect(
      await screen.findByText(/no tasks yet!/i)
    ).toBeInTheDocument()

    const user = userEvent.setup()
    const input = screen.getByLabelText(/task description/i)
    await user.type(input, 'Buy groceries')
    await user.click(screen.getByRole('button', { name: /add task/i }))

    expect(
      await screen.findByText(/unable to save task/i)
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /dismiss/i }))

    await waitFor(() => {
      expect(
        screen.queryByText(/unable to save task/i)
      ).not.toBeInTheDocument()
    })
  })

  it('shows update and delete errors', async () => {
    server.use(
      http.get('/api/tasks', () => {
        return HttpResponse.json([
          { id: 'task-1', description: 'Walk the dog', completed: false },
        ])
      }),
      http.patch('/api/tasks/:taskId', () => {
        return new HttpResponse(null, { status: 500 })
      }),
      http.delete('/api/tasks/:taskId', () => {
        return new HttpResponse(null, { status: 500 })
      })
    )

    render(<TasksPage />, { wrapper: createWrapper() })

    expect(await screen.findByText('Walk the dog')).toBeInTheDocument()

    const user = userEvent.setup()
    await user.click(
      screen.getByRole('checkbox', {
        name: /toggle completion for walk the dog/i,
      })
    )

    expect(
      await screen.findByText(/unable to update task/i)
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /dismiss/i }))

    await waitFor(() => {
      expect(
        screen.queryByText(/unable to update task/i)
      ).not.toBeInTheDocument()
    })

    await user.click(
      screen.getByRole('button', { name: /delete walk the dog/i })
    )

    expect(
      await screen.findByText(/unable to delete task/i)
    ).toBeInTheDocument()
  })
})
