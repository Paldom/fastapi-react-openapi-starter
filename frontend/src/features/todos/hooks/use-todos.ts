import { useQueryClient, type QueryKey } from '@tanstack/react-query'
import {
  useTodosCreate,
  useTodosDelete,
  useTodosList,
  useTodosUpdate,
} from '@/shared/api/generated/todos/todos'
import type {
  ErrorResponse,
  HTTPValidationError,
  TodoCreate,
  TodoRead,
  TodoUpdate,
  TodosListParams,
  TodosPage,
} from '@/shared/api/generated/models'

const listQueryKey: QueryKey = ['/todos']
const isTestEnv = import.meta.env.MODE === 'test'
const retryDelay = (attempt: number) =>
  isTestEnv ? 0 : Math.min(1000 * 2 ** attempt, 4000)
type TodosMutationContext = {
  previousQueries: Array<[QueryKey, TodosPage | undefined]>
}

const applyTodoUpdate = (todo: TodoRead, data: TodoUpdate) => ({
  ...todo,
  ...(data.description !== undefined ? { description: data.description } : {}),
  ...(data.is_completed !== undefined ? { is_completed: data.is_completed } : {}),
})

export function useTodosListQuery(params?: TodosListParams, enabled = true) {
  return useTodosList(params, {
    query: {
      enabled,
      retry: isTestEnv ? 0 : 2,
      retryDelay,
    },
  })
}

export function useTodosCreateMutation() {
  const queryClient = useQueryClient()
  const mutation = useTodosCreate({
    mutation: {
      retry: 0,
      onSuccess: () => {
        void queryClient.invalidateQueries({ queryKey: listQueryKey })
      },
    },
  })

  return {
    ...mutation,
    mutate: (data: TodoCreate) => mutation.mutate({ data }),
    mutateAsync: (data: TodoCreate) => mutation.mutateAsync({ data }),
  }
}

export function useTodosUpdateMutation() {
  const queryClient = useQueryClient()
  const mutation = useTodosUpdate<ErrorResponse | HTTPValidationError, TodosMutationContext>({
    mutation: {
      retry: isTestEnv ? 0 : 1,
      retryDelay,
      onMutate: async ({ todoId, data }) => {
        await queryClient.cancelQueries({ queryKey: listQueryKey })
        const previousQueries = queryClient.getQueriesData<TodosPage>({
          queryKey: listQueryKey,
        })

        queryClient.setQueriesData<TodosPage>({ queryKey: listQueryKey }, (old) => {
          if (!old) {
            return old
          }

          return {
            ...old,
            items: old.items.map((todo) =>
              todo.id === todoId ? applyTodoUpdate(todo, data) : todo
            ),
          }
        })

        return { previousQueries }
      },
      onError: (_error, _variables, context) => {
        context?.previousQueries?.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data)
        })
      },
      onSettled: () => {
        void queryClient.invalidateQueries({ queryKey: listQueryKey })
      },
    },
  })

  return {
    ...mutation,
    mutate: (todoId: string, data: TodoUpdate) =>
      mutation.mutate({ todoId, data }),
    mutateAsync: (todoId: string, data: TodoUpdate) =>
      mutation.mutateAsync({ todoId, data }),
  }
}

export function useTodosDeleteMutation() {
  const queryClient = useQueryClient()
  const mutation = useTodosDelete<ErrorResponse | HTTPValidationError, TodosMutationContext>({
    mutation: {
      retry: isTestEnv ? 0 : 1,
      retryDelay,
      onMutate: async ({ todoId }) => {
        await queryClient.cancelQueries({ queryKey: listQueryKey })
        const previousQueries = queryClient.getQueriesData<TodosPage>({
          queryKey: listQueryKey,
        })

        queryClient.setQueriesData<TodosPage>({ queryKey: listQueryKey }, (old) => {
          if (!old) {
            return old
          }

          return {
            ...old,
            items: old.items.filter((todo) => todo.id !== todoId),
            total: Math.max(0, old.total - 1),
          }
        })

        return { previousQueries }
      },
      onError: (_error, _variables, context) => {
        context?.previousQueries?.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data)
        })
      },
      onSettled: () => {
        void queryClient.invalidateQueries({ queryKey: listQueryKey })
      },
    },
  })

  return {
    ...mutation,
    mutate: (todoId: string) => mutation.mutate({ todoId }),
    mutateAsync: (todoId: string) => mutation.mutateAsync({ todoId }),
  }
}
