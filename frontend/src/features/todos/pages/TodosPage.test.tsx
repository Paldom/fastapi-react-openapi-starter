import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TodosPage } from './TodosPage'
import { TODO_DESCRIPTION_LIMIT, TODOS_STORAGE_KEY } from '../constants'
import { todoRepository } from '../data/todoRepository'
import type { Todo } from '../types'

const createStoredTodo = (overrides: Partial<Todo> = {}): Todo => ({
  id: overrides.id ?? 'todo-1',
  description: overrides.description ?? 'Write tests',
  completed: overrides.completed ?? false,
  createdAt: overrides.createdAt ?? '2024-01-01T00:00:00Z',
})

function renderTodosPage() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })

  const renderResult = render(
    <QueryClientProvider client={queryClient}>
      <TodosPage />
    </QueryClientProvider>
  )

  return Object.assign(renderResult, { queryClient })
}

async function waitForTodoFormReady() {
  const input = await screen.findByPlaceholderText('Add a task')
  const button = screen.getByRole('button', { name: /add/i })

  await waitFor(() => {
    expect(input).toBeEnabled()
    expect(button).toBeEnabled()
  })

  return { input, button }
}

describe('TodosPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('shows loading state while todos are pending', () => {
    vi.spyOn(todoRepository, 'list').mockImplementation(
      () => new Promise<Todo[]>(() => {})
    )

    const { container } = renderTodosPage()

    expect(screen.getByPlaceholderText('Add a task')).toBeDisabled()
    expect(screen.getByRole('button', { name: /add/i })).toBeDisabled()
    expect(container.querySelectorAll('.animate-pulse')).toHaveLength(3)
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

    const { input, button } = await waitForTodoFormReady()
    await user.type(input, 'Buy milk')
    await user.click(button)

    await waitFor(() => {
      expect(screen.getByText('Buy milk')).toBeInTheDocument()
    })
  })

  it('supports emojis and special characters in descriptions', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const { input, button } = await waitForTodoFormReady()
    const description = 'Plan launch ✅ #1'

    await user.type(input, description)
    await user.click(button)

    expect(await screen.findByText(description)).toBeInTheDocument()
  })

  it('renders long descriptions without truncation', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const { input, button } = await waitForTodoFormReady()
    const longDescription = 'L'.repeat(120)

    await user.type(input, longDescription)
    await user.click(button)

    const label = await screen.findByText(longDescription)
    expect(label).toHaveClass('break-words')
  })

  it('shows validation error when description is empty', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const { button } = await waitForTodoFormReady()
    await user.click(button)

    expect(
      screen.getByText("Description can't be empty.")
    ).toBeInTheDocument()
  })

  it('rejects whitespace-only descriptions', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const { input, button } = await waitForTodoFormReady()
    await user.type(input, '   ')
    await user.click(button)

    expect(
      screen.getByText("Description can't be empty.")
    ).toBeInTheDocument()
  })

  it('shows validation error when description exceeds the limit', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const { input, button } = await waitForTodoFormReady()
    await user.type(input, 'a'.repeat(TODO_DESCRIPTION_LIMIT + 1))
    await user.click(button)

    expect(
      screen.getByText('Keep it under 500 characters.')
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'No tasks yet. Add your first task to get started.'
      )
    ).toBeInTheDocument()
  })

  it('keeps the draft when create fails', async () => {
    const user = userEvent.setup()
    vi.spyOn(todoRepository, 'create').mockRejectedValue(new Error('fail'))
    renderTodosPage()

    const { input, button } = await waitForTodoFormReady()
    await user.type(input, 'Draft task')
    await user.click(button)

    expect(await screen.findByText('An error occurred')).toBeInTheDocument()
    expect(input).toHaveValue('Draft task')
  })

  it('edits a todo item', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const { input, button } = await waitForTodoFormReady()
    await user.type(input, 'Write tests')
    await user.click(button)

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

  it('keeps edit mode when updated description is invalid', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const { input, button } = await waitForTodoFormReady()
    await user.type(input, 'Review PRs')
    await user.click(button)

    await screen.findByText('Review PRs')

    await user.click(screen.getByLabelText('Task actions'))
    await user.click(screen.getByRole('button', { name: 'Edit' }))

    const editInput = screen.getByLabelText('Edit task description')
    await user.clear(editInput)
    await user.type(editInput, 'b'.repeat(TODO_DESCRIPTION_LIMIT + 1))
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(
      screen.getByText('Keep it under 500 characters.')
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Edit task description')).toBeInTheDocument()
  })

  it('cancels editing with Escape and keeps the original description', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const { input, button } = await waitForTodoFormReady()
    await user.type(input, 'Draft release notes')
    await user.click(button)

    await screen.findByText('Draft release notes')

    await user.click(screen.getByLabelText('Task actions'))
    await user.click(screen.getByRole('button', { name: 'Edit' }))

    const editInput = screen.getByLabelText('Edit task description')
    await user.clear(editInput)
    await user.type(editInput, 'Updated release notes')
    await user.keyboard('{Escape}')

    await waitFor(() => {
      expect(screen.getByText('Draft release notes')).toBeInTheDocument()
    })
    expect(
      screen.queryByLabelText('Edit task description')
    ).not.toBeInTheDocument()
  })

  it('loads todos saved in storage after refresh', async () => {
    const user = userEvent.setup()
    const { unmount } = renderTodosPage()

    const { input, button } = await waitForTodoFormReady()
    await user.type(input, 'Persisted task')
    await user.click(button)
    await screen.findByText('Persisted task')

    unmount()

    renderTodosPage()
    expect(await screen.findByText('Persisted task')).toBeInTheDocument()
  })

  it('reads existing todos from storage on load', async () => {
    const storedTodo = createStoredTodo({ description: 'From storage' })
    localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify([storedTodo]))

    renderTodosPage()

    expect(await screen.findByText('From storage')).toBeInTheDocument()
  })

  it('toggles completion without reordering items', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const { input, button } = await waitForTodoFormReady()
    await user.type(input, 'First task')
    await user.click(button)
    await screen.findByText('First task')

    await user.type(input, 'Second task')
    await user.click(button)
    await screen.findByText('Second task')

    const listItems = screen.getAllByRole('listitem')
    expect(within(listItems[0]).getByText('First task')).toBeInTheDocument()
    expect(within(listItems[1]).getByText('Second task')).toBeInTheDocument()

    await user.click(within(listItems[0]).getByRole('checkbox'))

    await waitFor(() => {
      const refreshedItems = screen.getAllByRole('listitem')
      expect(within(refreshedItems[0]).getByRole('checkbox')).toBeChecked()
      expect(within(refreshedItems[0]).getByText('First task')).toBeInTheDocument()
      expect(within(refreshedItems[1]).getByText('Second task')).toBeInTheDocument()
    })
  })

  it('recovers from storage errors after retry', async () => {
    const user = userEvent.setup()
    localStorage.setItem('todos-v1', '{')
    renderTodosPage()

    expect(
      await screen.findByText('Something went wrong. Try again.')
    ).toBeInTheDocument()

    localStorage.setItem('todos-v1', '[]')
    await user.click(screen.getByRole('button', { name: 'Retry' }))

    await waitFor(() => {
      expect(
        screen.queryByText('Something went wrong. Try again.')
      ).not.toBeInTheDocument()
    })

    expect(
      screen.getByText(
        'No tasks yet. Add your first task to get started.'
      )
    ).toBeInTheDocument()
  })

  it('deletes a todo item with confirmation', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const { input, button } = await waitForTodoFormReady()
    await user.type(input, 'Ship release')
    await user.click(button)

    await screen.findByText('Ship release')

    await user.click(screen.getByLabelText('Task actions'))
    await user.click(screen.getByRole('button', { name: 'Delete' }))

    const dialog = await screen.findByRole('dialog')
    await user.click(within(dialog).getByRole('button', { name: 'Delete' }))

    await waitFor(() => {
      expect(screen.queryByText('Ship release')).not.toBeInTheDocument()
    })
  })

  it('keeps a todo when delete confirmation is cancelled', async () => {
    const user = userEvent.setup()
    renderTodosPage()

    const { input, button } = await waitForTodoFormReady()
    await user.type(input, 'Follow up with design')
    await user.click(button)

    await screen.findByText('Follow up with design')

    await user.click(screen.getByLabelText('Task actions'))
    await user.click(screen.getByRole('button', { name: 'Delete' }))

    const dialog = await screen.findByRole('dialog')
    await user.click(within(dialog).getByRole('button', { name: 'Cancel' }))

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
    expect(screen.getByText('Follow up with design')).toBeInTheDocument()
  })
})
