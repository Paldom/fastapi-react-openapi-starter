import type { RouteObject } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { router } from './routes'

describe('router configuration', () => {
  it('defines root, tasks, health, and users routes with lazy components', async () => {
    const rootRoute = router.routes[0] as RouteObject
    expect(rootRoute.path).toBe('/')
    expect(rootRoute.children?.length).toBeGreaterThanOrEqual(3)

    const tasksRoute = rootRoute.children?.find((child) => child.index)
    const healthRoute = rootRoute.children?.find((child) => child.path === 'health')
    const usersRoute = rootRoute.children?.find((child) => child.path === 'users')

    expect(tasksRoute?.lazy).toBeDefined()
    expect(healthRoute?.lazy).toBeDefined()
    expect(usersRoute?.lazy).toBeDefined()

    const tasksLazyFn = tasksRoute?.lazy
    const healthLazyFn = healthRoute?.lazy
    const usersLazyFn = usersRoute?.lazy

    const tasksLazy =
      typeof tasksLazyFn === 'function' ? await tasksLazyFn() : null
    const healthLazy =
      typeof healthLazyFn === 'function' ? await healthLazyFn() : null
    const usersLazy =
      typeof usersLazyFn === 'function' ? await usersLazyFn() : null

    expect(
      (tasksLazy as { Component?: unknown } | null)?.Component
    ).toBeTruthy()
    expect(
      (healthLazy as { Component?: unknown } | null)?.Component
    ).toBeTruthy()
    expect(
      (usersLazy as { Component?: unknown } | null)?.Component
    ).toBeTruthy()
  })

  it('has error elements for routes', () => {
    const rootRoute = router.routes[0] as RouteObject
    expect(rootRoute.errorElement).toBeDefined()

    const tasksRoute = rootRoute.children?.find((child) => child.index)
    const healthRoute = rootRoute.children?.find((child) => child.path === 'health')
    const usersRoute = rootRoute.children?.find((child) => child.path === 'users')

    expect(tasksRoute?.errorElement).toBeDefined()
    expect(healthRoute?.errorElement).toBeDefined()
    expect(usersRoute?.errorElement).toBeDefined()
  })
})
