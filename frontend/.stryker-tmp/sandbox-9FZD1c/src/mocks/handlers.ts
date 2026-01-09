// @ts-nocheck
import { getAuthMeMockHandler, getAuthTokenMockHandler } from '@/shared/api/generated/auth/auth.msw'
import { getHealthLiveMockHandler, getHealthReadyMockHandler } from '@/shared/api/generated/health/health.msw'
import {
  getTodosCreateMockHandler,
  getTodosDeleteMockHandler,
  getTodosGetMockHandler,
  getTodosListMockHandler,
  getTodosUpdateMockHandler,
} from '@/shared/api/generated/todos/todos.msw'
import {
  getUsersCreateMockHandler,
  getUsersGetMockHandler,
  getUsersListMockHandler,
} from '@/shared/api/generated/users/users.msw'
import type {
  TodoCreate,
  TodoRead,
  TodoUpdate,
  TodosPage,
  UserCreate,
  UserRead,
  UsersPage,
} from '@/shared/api/generated/models'

const timestamp = '2025-01-01T00:00:00Z'
const baseUser: UserRead = {
  id: '11111111-1111-1111-1111-111111111111',
  email: 'user@example.com',
  created_at: timestamp,
  updated_at: timestamp,
}
const baseUsersPage: UsersPage = {
  items: [baseUser],
  total: 1,
  limit: 100,
  offset: 0,
}
const baseTodo: TodoRead = {
  id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  user_id: baseUser.id,
  description: 'Initial todo',
  is_completed: false,
  created_at: timestamp,
  updated_at: timestamp,
}
const baseTodosPage: TodosPage = {
  items: [],
  total: 0,
  limit: 100,
  offset: 0,
}

export const handlers = [
  getHealthLiveMockHandler({ status: 'ok' }),
  getHealthReadyMockHandler({ status: 'ok' }),
  getAuthTokenMockHandler({ access_token: 'test-token', token_type: 'bearer' }),
  getAuthMeMockHandler(baseUser),
  getUsersListMockHandler(baseUsersPage),
  getUsersGetMockHandler(baseUser),
  getUsersCreateMockHandler(async (info) => {
    const body = (await info.request.json()) as UserCreate
    return {
      id: '22222222-2222-2222-2222-222222222222',
      email: body.email,
      created_at: timestamp,
      updated_at: timestamp,
    }
  }),
  getTodosListMockHandler(baseTodosPage),
  getTodosGetMockHandler(baseTodo),
  getTodosCreateMockHandler(async (info) => {
    const body = (await info.request.json()) as TodoCreate
    return {
      ...baseTodo,
      id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      description: body.description,
      is_completed: false,
      created_at: timestamp,
      updated_at: timestamp,
    }
  }),
  getTodosUpdateMockHandler(async (info) => {
    const body = (await info.request.json()) as TodoUpdate
    return {
      ...baseTodo,
      description: body.description ?? baseTodo.description,
      is_completed: body.is_completed ?? baseTodo.is_completed,
      updated_at: timestamp,
    }
  }),
  getTodosDeleteMockHandler(),
]
