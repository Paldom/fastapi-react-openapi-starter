import { TODOS_STORAGE_KEY } from '../constants'
import type { Todo } from '../types'

export type TodoCreateInput = {
  description: string
}

export type TodoUpdateInput = {
  id: string
  description?: string
  completed?: boolean
}

export type TodoDeleteInput = {
  id: string
}

export type TodoRepository = {
  list: () => Promise<Todo[]>
  create: (input: TodoCreateInput) => Promise<Todo>
  update: (input: TodoUpdateInput) => Promise<Todo>
  remove: (input: TodoDeleteInput) => Promise<void>
}

const delayMs = import.meta.env.MODE === 'test' ? 0 : 200

const delay = () =>
  new Promise<void>((resolve) => {
    setTimeout(() => resolve(), delayMs)
  })

const resolveTodoDataSource = (): 'local' | 'api' => {
  const source = import.meta.env.VITE_TODO_DATA_SOURCE
  if (source === 'local') {
    return 'local'
  }

  return 'api'
}

const getStorage = () => {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    return window.localStorage
  } catch {
    return null
  }
}

const isTodo = (value: unknown): value is Todo => {
  if (!value || typeof value !== 'object') {
    return false
  }

  const record = value as Todo
  return (
    typeof record.id === 'string' &&
    typeof record.description === 'string' &&
    typeof record.completed === 'boolean' &&
    typeof record.createdAt === 'string'
  )
}

const readTodos = (): Todo[] => {
  const storage = getStorage()
  if (!storage) {
    return []
  }

  const raw = storage.getItem(TODOS_STORAGE_KEY)
  if (!raw) {
    return []
  }

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      throw new Error('Invalid todos payload')
    }

    return parsed.filter(isTodo)
  } catch {
    throw new Error('Unable to load todos')
  }
}

const writeTodos = (todos: Todo[]) => {
  const storage = getStorage()
  if (!storage) {
    return
  }

  storage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos))
}

const updateStoredTodos = (updater: (todos: Todo[]) => Todo[]) => {
  const next = updater(readTodos())
  writeTodos(next)
  return next
}

let todoCounter = 0
const createTodoId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }

  todoCounter += 1
  return `todo-${Date.now()}-${todoCounter}`
}

const createTodo = (description: string): Todo => ({
  id: createTodoId(),
  description,
  completed: false,
  createdAt: new Date().toISOString(),
})

const createLocalRepository = (): TodoRepository => ({
  list: async () => {
    await delay()
    return readTodos()
  },
  create: async ({ description }) => {
    await delay()
    const newTodo = createTodo(description)
    updateStoredTodos((current) => [...current, newTodo])
    return newTodo
  },
  update: async ({ id, description, completed }) => {
    await delay()
    const todos = updateStoredTodos((current) =>
      current.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              description: description ?? todo.description,
              completed: completed ?? todo.completed,
            }
          : todo
      )
    )
    const updatedTodo = todos.find((todo) => todo.id === id)

    if (!updatedTodo) {
      throw new Error('Todo not found')
    }

    return updatedTodo
  },
  remove: async ({ id }) => {
    await delay()
    updateStoredTodos((current) => current.filter((todo) => todo.id !== id))
  },
})

const createApiRepository = (): TodoRepository => {
  const buildNotReadyError = () =>
    new Error(
      'Todo API contract not available yet. Set VITE_TODO_DATA_SOURCE=local until /todos endpoints are defined in openapi/openapi.json.'
    )

  const rejectNotReady = <T>(): Promise<T> =>
    Promise.reject(buildNotReadyError())

  return {
    list: () => rejectNotReady(),
    create: () => rejectNotReady(),
    update: () => rejectNotReady(),
    remove: () => rejectNotReady(),
  }
}

// Local storage is a temporary fallback until the Todo API contract exists.
// Set VITE_TODO_DATA_SOURCE=local to enable it.
export const todoRepository: TodoRepository =
  resolveTodoDataSource() === 'api'
    ? createApiRepository()
    : createLocalRepository()
