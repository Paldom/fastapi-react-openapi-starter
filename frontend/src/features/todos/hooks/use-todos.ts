import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { TODOS_STORAGE_KEY } from '../constants'
import type { Todo } from '../types'

type TodoCreateInput = {
  description: string
}

type TodoUpdateInput = {
  id: string
  description?: string
  completed?: boolean
}

type TodoDeleteInput = {
  id: string
}

const TODOS_QUERY_KEY = ['todos']
const delayMs = import.meta.env.MODE === 'test' ? 0 : 200

const delay = () =>
  new Promise<void>((resolve) => {
    setTimeout(() => resolve(), delayMs)
  })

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
    const parsed = JSON.parse(raw)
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

export function useTodosQuery() {
  return useQuery({
    queryKey: TODOS_QUERY_KEY,
    queryFn: async () => {
      await delay()
      return readTodos()
    },
  })
}

export function useTodoCreateMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ description }: TodoCreateInput) => {
      await delay()
      const newTodo = createTodo(description)
      const todos = updateStoredTodos((current) => [...current, newTodo])
      return { todos, todo: newTodo }
    },
    onSuccess: (data) => {
      queryClient.setQueryData(TODOS_QUERY_KEY, data.todos)
    },
  })
}

export function useTodoUpdateMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, description, completed }: TodoUpdateInput) => {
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

      return { todos, todo: updatedTodo }
    },
    onSuccess: (data) => {
      queryClient.setQueryData(TODOS_QUERY_KEY, data.todos)
    },
  })
}

export function useTodoDeleteMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id }: TodoDeleteInput) => {
      await delay()
      const todos = updateStoredTodos((current) =>
        current.filter((todo) => todo.id !== id)
      )
      return { todos }
    },
    onSuccess: (data) => {
      queryClient.setQueryData(TODOS_QUERY_KEY, data.todos)
    },
  })
}
