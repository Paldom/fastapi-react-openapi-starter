// @ts-nocheck
import { describe, expect, it, beforeEach, vi } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { TodoRead } from '@/shared/api/generated/models'
import { TodoItem } from './TodoItem'

const mockUpdate = vi.fn()
const mockUpdateAsync = vi.fn()
const mockUpdateReset = vi.fn()
const mockDelete = vi.fn()
const mockDeleteAsync = vi.fn()
const mockDeleteReset = vi.fn()
const updateState = { isError: false, isPending: false }
const deleteState = { isError: false, isPending: false }

vi.mock('../hooks/use-todos', () => ({
  useTodosUpdateMutation: () => ({
    mutate: mockUpdate,
    mutateAsync: mockUpdateAsync,
    reset: mockUpdateReset,
    isError: updateState.isError,
    isPending: updateState.isPending,
  }),
  useTodosDeleteMutation: () => ({
    mutate: mockDelete,
    mutateAsync: mockDeleteAsync,
    reset: mockDeleteReset,
    isError: deleteState.isError,
    isPending: deleteState.isPending,
  }),
}))

const baseTodo: TodoRead = {
  id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  user_id: '11111111-1111-1111-1111-111111111111',
  description: 'Write tests',
  is_completed: false,
  created_at: '2025-01-01T00:00:00Z',
  updated_at: '2025-01-01T00:00:00Z',
}

beforeEach(() => {
  mockUpdate.mockReset()
  mockUpdateAsync.mockReset()
  mockUpdateReset.mockReset()
  mockDelete.mockReset()
  mockDeleteAsync.mockReset()
  mockDeleteReset.mockReset()
  updateState.isError = false
  updateState.isPending = false
  deleteState.isError = false
  deleteState.isPending = false
  mockUpdateAsync.mockResolvedValue({})
  mockDeleteAsync.mockResolvedValue({})
})

describe('TodoItem', () => {
  it('renders completed todos with a visual indicator', () => {
    render(<TodoItem todo={{ ...baseTodo, is_completed: true }} />)

    const description = screen.getByText(baseTodo.description)
    expect(description).toHaveClass('line-through')
    expect(
      screen.getByRole('checkbox', { name: /mark as incomplete/i })
    ).toBeChecked()
  })

  it('toggles completion state when checkbox is clicked', async () => {
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} />)

    await user.click(screen.getByRole('checkbox', { name: /mark as complete/i }))

    expect(mockUpdateReset).toHaveBeenCalled()
    expect(mockUpdate).toHaveBeenCalledWith(baseTodo.id, { is_completed: true })
  })

  it('shows a validation error when saving an empty description', async () => {
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} />)

    await user.click(screen.getByRole('button', { name: /edit/i }))
    const input = screen.getByLabelText(/edit todo description/i)
    await user.clear(input)
    await user.click(screen.getByRole('button', { name: /save/i }))

    expect(
      await screen.findByText('Enter a todo description.')
    ).toBeInTheDocument()
    expect(mockUpdateAsync).not.toHaveBeenCalled()
  })

  it('exits edit mode without saving when description is unchanged', async () => {
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} />)

    await user.click(screen.getByRole('button', { name: /edit/i }))
    await user.click(screen.getByRole('button', { name: /save/i }))

    await waitFor(() => {
      expect(
        screen.queryByLabelText(/edit todo description/i)
      ).not.toBeInTheDocument()
    })
    expect(mockUpdateAsync).not.toHaveBeenCalled()
  })

  it('cancels editing and keeps the original description', async () => {
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} />)

    await user.click(screen.getByRole('button', { name: /edit/i }))
    const input = screen.getByLabelText(/edit todo description/i)
    await user.clear(input)
    await user.type(input, 'New description')

    await user.click(screen.getByRole('button', { name: /cancel/i }))

    await waitFor(() => {
      expect(
        screen.queryByLabelText(/edit todo description/i)
      ).not.toBeInTheDocument()
    })
    expect(screen.getByText(baseTodo.description)).toBeInTheDocument()
    expect(mockUpdateAsync).not.toHaveBeenCalled()
  })

  it('saves updated descriptions', async () => {
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} />)

    await user.click(screen.getByRole('button', { name: /edit/i }))
    const input = screen.getByLabelText(/edit todo description/i)
    await user.clear(input)
    await user.type(input, 'Ship release')
    await user.click(screen.getByRole('button', { name: /save/i }))

    await waitFor(() => {
      expect(mockUpdateAsync).toHaveBeenCalledWith(baseTodo.id, {
        description: 'Ship release',
      })
    })
  })

  it('shows a validation error when description exceeds 500 characters', async () => {
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} />)

    await user.click(screen.getByRole('button', { name: /edit/i }))
    const input = screen.getByLabelText(/edit todo description/i)
    fireEvent.change(input, { target: { value: 'a'.repeat(501) } })
    await user.click(screen.getByRole('button', { name: /save/i }))

    expect(
      await screen.findByText('Keep todos under 500 characters.')
    ).toBeInTheDocument()
    expect(mockUpdateAsync).not.toHaveBeenCalled()
  })

  it('requires confirmation before deleting a todo', async () => {
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} />)

    await user.click(screen.getByRole('button', { name: /delete/i }))
    const dialog = screen.getByRole('alertdialog')

    await user.click(within(dialog).getByRole('button', { name: /cancel/i }))

    await waitFor(() => {
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    })
    expect(mockDeleteAsync).not.toHaveBeenCalled()
  })

  it('calls delete mutation when confirmation is accepted', async () => {
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} />)

    await user.click(screen.getByRole('button', { name: /delete/i }))
    const dialog = screen.getByRole('alertdialog')

    await user.click(within(dialog).getByRole('button', { name: /^delete$/i }))

    await waitFor(() => {
      expect(mockDeleteAsync).toHaveBeenCalledWith(baseTodo.id)
    })
  })
})
