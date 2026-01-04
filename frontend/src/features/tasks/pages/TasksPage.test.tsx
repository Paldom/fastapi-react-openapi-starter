import { describe, expect, it } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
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
})
