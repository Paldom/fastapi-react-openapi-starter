import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { SideNav } from './SideNav'
import { useUIStore } from '@/shared/store/ui'

describe('SideNav', () => {
  function renderWithRouter(pathname = '/') {
    return render(
      <MemoryRouter initialEntries={[pathname]}>
        <SideNav />
      </MemoryRouter>
    )
  }

  it('renders navigation links when expanded', () => {
    useUIStore.setState({ sidebarCollapsed: false })
    renderWithRouter()

    expect(screen.getByText('ToDo')).toBeInTheDocument()
    expect(screen.getByText('Health')).toBeInTheDocument()
    expect(screen.getByText('Users')).toBeInTheDocument()
  })

  it('highlights active route', () => {
    useUIStore.setState({ sidebarCollapsed: false })
    renderWithRouter('/')

    const tasksLink = screen.getByRole('link', { name: /todo/i })
    expect(tasksLink).toHaveAttribute('aria-current', 'page')
  })

  it('hides labels when collapsed', () => {
    useUIStore.setState({ sidebarCollapsed: true })
    renderWithRouter()

    expect(screen.queryByText('ToDo')).not.toBeInTheDocument()
    expect(screen.queryByText('Health')).not.toBeInTheDocument()
    expect(screen.queryByText('Users')).not.toBeInTheDocument()
  })

  it('highlights users route when active', () => {
    useUIStore.setState({ sidebarCollapsed: false })
    renderWithRouter('/users')

    const usersLink = screen.getByRole('link', { name: /users/i })
    expect(usersLink).toHaveAttribute('aria-current', 'page')
  })
})
