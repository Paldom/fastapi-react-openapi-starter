import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { customInstance } from '@/shared/api/client'

export type Task = {
  id: string
  description: string
  completed: boolean
}

type TaskUpdatePayload = {
  taskId: string
  completed: boolean
}

const tasksQueryKey = ['tasks']

const listTasks = () => {
  return customInstance<Task[]>({
    url: '/tasks',
    method: 'GET',
  })
}

const createTask = (description: string) => {
  return customInstance<Task>({
    url: '/tasks',
    method: 'POST',
    data: { description },
  })
}

const updateTask = ({ taskId, completed }: TaskUpdatePayload) => {
  return customInstance<Task>({
    url: `/tasks/${taskId}`,
    method: 'PATCH',
    data: { completed },
  })
}

const deleteTask = (taskId: string) => {
  return customInstance<void>({
    url: `/tasks/${taskId}`,
    method: 'DELETE',
  })
}

export function useTasksQuery() {
  return useQuery({
    queryKey: tasksQueryKey,
    queryFn: listTasks,
  })
}

export function useTaskCreateMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: tasksQueryKey })
    },
  })
}

export function useTaskUpdateMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateTask,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: tasksQueryKey })
    },
  })
}

export function useTaskDeleteMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: tasksQueryKey })
    },
  })
}
