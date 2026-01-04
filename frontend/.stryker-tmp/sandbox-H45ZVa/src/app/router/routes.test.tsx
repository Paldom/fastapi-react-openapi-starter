// @ts-nocheck
import type { RouteObject } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { router } from './routes'

describe('router configuration', () => {
  it('defines root, health, and users routes with lazy components', async () => {
    const rootRoute = router.routes[0] as RouteObject
    expect(rootRoute.path).toBe('/')
    expect(rootRoute.children?.length).toBeGreaterThanOrEqual(2)

    const healthRoute = rootRoute.children?.find((child) => child.index)
    const usersRoute = rootRoute.children?.find((child) => child.path === 'users')

    expect(healthRoute?.lazy).toBeDefined()
    expect(usersRoute?.lazy).toBeDefined()

    const healthLazyFn = healthRoute?.lazy
    const usersLazyFn = usersRoute?.lazy

    const healthLazy =
      typeof healthLazyFn === 'function' ? await healthLazyFn() : null
    const usersLazy =
      typeof usersLazyFn === 'function' ? await usersLazyFn() : null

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

    const healthRoute = rootRoute.children?.find((child) => child.index)
    const usersRoute = rootRoute.children?.find((child) => child.path === 'users')

    expect(healthRoute?.errorElement).toBeDefined()
    expect(usersRoute?.errorElement).toBeDefined()
  })
})
