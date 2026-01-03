import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TodosPage } from './TodosPage'

function renderTodosPage() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <TodosPage />
    </QueryClientProvider>
  )
}

describe('TodosPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('shows empty state when there are no todos', async () => {
    renderTodosPage()

    expect(
      await screen.findByText(
        'No tasks yet. Add your first task to get started.'
      )
    ).toBeInTheDocument()
  })

  it('adds a todo item', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const input = await screen.findByPlaceholderText('Add a task')
    await user.type(input, 'Buy milk')
    await user.click(screen.getByRole('button', { name: /add/i }))

    await waitFor(() => {
      expect(screen.getByText('Buy milk')).toBeInTheDocument()
    })
  })

  it('shows validation error when description is empty', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    await user.click(await screen.findByRole('button', { name: /add/i }))

    expect(
      screen.getByText("Description can't be empty.")
    ).toBeInTheDocument()
  })

  it('edits a todo item', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const input = await screen.findByPlaceholderText('Add a task')
    await user.type(input, 'Write tests')
    await user.click(screen.getByRole('button', { name: /add/i }))

    await screen.findByText('Write tests')

    await user.click(screen.getByLabelText('Task actions'))
    await user.click(screen.getByRole('button', { name: 'Edit' }))

    const editInput = screen.getByLabelText('Edit task description')
    await user.clear(editInput)
    await user.type(editInput, 'Write more tests')
    await user.keyboard('{Enter}')

    await waitFor(() => {
      expect(screen.getByText('Write more tests')).toBeInTheDocument()
    })
  })

  it('deletes a todo item with confirmation', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const input = await screen.findByPlaceholderText('Add a task')
    await user.type(input, 'Ship release')
    await user.click(screen.getByRole('button', { name: /add/i }))

    await screen.findByText('Ship release')

    await user.click(screen.getByLabelText('Task actions'))
    await user.click(screen.getByRole('button', { name: 'Delete' }))

    const dialog = await screen.findByRole('dialog')
    await user.click(within(dialog).getByRole('button', { name: 'Delete' }))

    await waitFor(() => {
      expect(screen.queryByText('Ship release')).not.toBeInTheDocument()
    })
  })
})
