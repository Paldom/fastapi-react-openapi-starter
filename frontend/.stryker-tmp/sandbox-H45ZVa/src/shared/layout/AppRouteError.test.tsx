// @ts-nocheck
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RouterProvider, createMemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { AppRouteError } from '@/shared/layout/AppRouteError'

function ThrowError(): React.ReactElement {
  throw new Error('Kaboom')
}

describe('AppRouteError', () => {
  it('renders the fallback UI when a route throws an Error', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

    const router = createMemoryRouter([
      {
        path: '/',
        element: <ThrowError />,
        errorElement: <AppRouteError />,
      },
    ])

    render(<RouterProvider router={router} />)

    expect(
      await screen.findByRole('heading', { name: /something went wrong/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('Kaboom')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /go back home/i })).toBeInTheDocument()

    consoleError.mockRestore()
  })

  it('renders fallback message for unknown error types', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

    // Throw a non-Error object (testing edge case)
    function ThrowString(): React.ReactElement {
      // eslint-disable-next-line @typescript-eslint/only-throw-error
      throw 'Unknown error'
    }

    const router = createMemoryRouter([
      {
        path: '/',
        element: <ThrowString />,
        errorElement: <AppRouteError />,
      },
    ])

    render(<RouterProvider router={router} />)

    expect(
      await screen.findByRole('heading', { name: /something went wrong/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('An unexpected error occurred.')).toBeInTheDocument()

    consoleError.mockRestore()
  })

  it('allows retrying via try again button', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()

    const router = createMemoryRouter([
      {
        path: '/',
        element: <ThrowError />,
        errorElement: <AppRouteError />,
      },
    ])

    render(<RouterProvider router={router} />)

    await screen.findByRole('heading', { name: /something went wrong/i })
    const tryAgainButton = screen.getByRole('button', { name: /try again/i })

    await user.click(tryAgainButton)
    // The click triggers navigation(0), which reloads the route

    consoleError.mockRestore()
  })

  it('allows navigating home via go back home button', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()

    const router = createMemoryRouter([
      {
        path: '/',
        element: <div>Home</div>,
      },
      {
        path: '/error',
        element: <ThrowError />,
        errorElement: <AppRouteError />,
      },
    ], { initialEntries: ['/error'] })

    render(<RouterProvider router={router} />)

    await screen.findByRole('heading', { name: /something went wrong/i })
    const homeButton = screen.getByRole('button', { name: /go back home/i })

    await user.click(homeButton)

    expect(await screen.findByText('Home')).toBeInTheDocument()

    consoleError.mockRestore()
  })
})
