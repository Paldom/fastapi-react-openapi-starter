import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { Todo } from '../types'
import {
  todoRepository,
  type TodoCreateInput,
  type TodoDeleteInput,
  type TodoUpdateInput,
} from '../data/todoRepository'

const TODOS_QUERY_KEY = ['todos']
export function useTodosQuery() {
  return useQuery({
    queryKey: TODOS_QUERY_KEY,
    queryFn: async () => {
      return todoRepository.list()
    },
  })
}

export function useTodoCreateMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ description }: TodoCreateInput) => {
      return todoRepository.create({ description })
    },
    onSuccess: (todo) => {
      queryClient.setQueryData<Todo[]>(TODOS_QUERY_KEY, (current) =>
        current ? [...current, todo] : [todo]
      )
    },
  })
}

export function useTodoUpdateMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, description, completed }: TodoUpdateInput) => {
      return todoRepository.update({ id, description, completed })
    },
    onSuccess: (todo) => {
      queryClient.setQueryData<Todo[]>(TODOS_QUERY_KEY, (current) =>
        current
          ? current.map((item) => (item.id === todo.id ? todo : item))
          : current
      )
    },
  })
}

export function useTodoDeleteMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id }: TodoDeleteInput) => {
      await todoRepository.remove({ id })
    },
    onSuccess: (_data, variables) => {
      queryClient.setQueryData<Todo[]>(TODOS_QUERY_KEY, (current) =>
        current ? current.filter((todo) => todo.id !== variables.id) : current
      )
    },
  })
}
