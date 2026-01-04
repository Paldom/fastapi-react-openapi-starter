// @ts-nocheck
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TODOS_STORAGE_KEY } from '../constants'
import type { Todo } from '../types'

const createStoredTodo = (overrides: Partial<Todo> = {}): Todo => ({
  id: overrides.id ?? 'todo-1',
  description: overrides.description ?? 'Write tests',
  completed: overrides.completed ?? false,
  createdAt: overrides.createdAt ?? '2024-01-01T00:00:00Z',
})

describe('todoRepository (local)', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.resetModules()
    vi.stubEnv('VITE_TODO_DATA_SOURCE', 'local')
  })

  it('returns an empty list when storage is empty', async () => {
    const { todoRepository } = await import('./todoRepository')

    await expect(todoRepository.list()).resolves.toEqual([])
  })

  it('creates and persists todos', async () => {
    const { todoRepository } = await import('./todoRepository')

    const created = await todoRepository.create({ description: 'Write tests' })

    expect(created.description).toBe('Write tests')
    expect(created.completed).toBe(false)
    expect(created.createdAt).toEqual(expect.any(String))

    const stored = JSON.parse(localStorage.getItem(TODOS_STORAGE_KEY) ?? '[]')
    expect(stored).toHaveLength(1)
    expect(stored[0].description).toBe('Write tests')
  })

  it('updates todos and preserves existing fields', async () => {
    const { todoRepository } = await import('./todoRepository')

    const created = await todoRepository.create({ description: 'Refactor code' })
    const updated = await todoRepository.update({
      id: created.id,
      completed: true,
    })

    expect(updated.id).toBe(created.id)
    expect(updated.completed).toBe(true)
    expect(updated.description).toBe(created.description)
    expect(updated.createdAt).toBe(created.createdAt)

    const renamed = await todoRepository.update({
      id: created.id,
      description: 'Refactor components',
    })
    expect(renamed.description).toBe('Refactor components')
    expect(renamed.completed).toBe(true)
  })

  it('removes todos by id', async () => {
    const { todoRepository } = await import('./todoRepository')

    const created = await todoRepository.create({ description: 'Ship release' })
    await todoRepository.remove({ id: created.id })

    await expect(todoRepository.list()).resolves.toEqual([])
  })

  it('filters invalid items from storage', async () => {
    const { todoRepository } = await import('./todoRepository')
    const validTodo = createStoredTodo()

    localStorage.setItem(
      TODOS_STORAGE_KEY,
      JSON.stringify([validTodo, { id: 1, description: 123 }])
    )

    await expect(todoRepository.list()).resolves.toEqual([validTodo])
  })

  it('throws when stored data is invalid', async () => {
    const { todoRepository } = await import('./todoRepository')

    localStorage.setItem(TODOS_STORAGE_KEY, '{')

    await expect(todoRepository.list()).rejects.toThrow('Unable to load todos')
  })

  it('throws when updating a missing todo', async () => {
    const { todoRepository } = await import('./todoRepository')

    await expect(
      todoRepository.update({ id: 'missing', description: 'Update' })
    ).rejects.toThrow('Todo not found')
  })
})

describe('todoRepository (api)', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.resetModules()
  })

  afterEach(() => {
    vi.stubEnv('VITE_TODO_DATA_SOURCE', 'local')
  })

  it('rejects operations when the API contract is unavailable', async () => {
    vi.stubEnv('VITE_TODO_DATA_SOURCE', 'api')
    const { todoRepository } = await import('./todoRepository')

    await expect(todoRepository.list()).rejects.toThrow(
      'Todo API contract not available yet.'
    )
  })
})
