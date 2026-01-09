import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '@/shared/layout/AppLayout'
import { AppRouteError } from '@/shared/layout/AppRouteError'

const hydrateFallback = (
  <div className="flex min-h-screen items-center justify-center">
    <p>Loading application...</p>
  </div>
)

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <AppRouteError />,
    hydrateFallbackElement: hydrateFallback,
    children: [
      {
        index: true,
        lazy: async () => {
          const { HealthPage } = await import('@/features/health/pages/HealthPage')
          return { Component: HealthPage }
        },
        errorElement: <AppRouteError />,
      },
      {
        path: 'users',
        lazy: async () => {
          const { UsersPage } = await import('@/features/users/pages/UsersPage')
          return { Component: UsersPage }
        },
        errorElement: <AppRouteError />,
      },
      {
        path: 'todos',
        lazy: async () => {
          const { TodosPage } = await import('@/features/todos/pages/TodosPage')
          return { Component: TodosPage }
        },
        errorElement: <AppRouteError />,
      },
    ],
  },
])
