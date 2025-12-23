import { useQueryClient } from '@tanstack/react-query'
import { useAuthMe, useAuthToken } from '@/shared/api/generated/auth/auth'
import {
  useUsersCreate,
  useUsersList,
} from '@/shared/api/generated/users/users'
import type {
  BodyAuthToken,
  UserCreate,
  UsersListParams,
} from '@/shared/api/generated/models'

export function useUsersListQuery(params?: UsersListParams, enabled = true) {
  return useUsersList(params, {
    query: { enabled },
  })
}

export function useUsersCreateMutation() {
  const queryClient = useQueryClient()
  const mutation = useUsersCreate({
    mutation: {
      onSuccess: () => {
        void queryClient.invalidateQueries({ queryKey: ['/users'] })
      },
    },
  })

  return {
    ...mutation,
    mutate: (data: UserCreate) => mutation.mutate({ data }),
    mutateAsync: (data: UserCreate) => mutation.mutateAsync({ data }),
  }
}

export function useAuthTokenMutation() {
  const mutation = useAuthToken()

  return {
    ...mutation,
    mutate: (data: BodyAuthToken) => mutation.mutate({ data }),
    mutateAsync: (data: BodyAuthToken) => mutation.mutateAsync({ data }),
  }
}

export function useAuthMeQuery(enabled = true) {
  return useAuthMe({
    query: { enabled },
  })
}
