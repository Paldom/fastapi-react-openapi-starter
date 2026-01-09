// @ts-nocheck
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

    expect(screen.getByText('Health')).toBeInTheDocument()
    expect(screen.getByText('Users')).toBeInTheDocument()
    expect(screen.getByText('Todos')).toBeInTheDocument()
  })

  it('highlights active route', () => {
    useUIStore.setState({ sidebarCollapsed: false })
    renderWithRouter('/')

    const healthLink = screen.getByRole('link', { name: /health/i })
    expect(healthLink).toHaveAttribute('aria-current', 'page')
  })

  it('hides labels when collapsed', () => {
    useUIStore.setState({ sidebarCollapsed: true })
    renderWithRouter()

    expect(screen.queryByText('Health')).not.toBeInTheDocument()
    expect(screen.queryByText('Users')).not.toBeInTheDocument()
    expect(screen.queryByText('Todos')).not.toBeInTheDocument()
  })

  it('highlights users route when active', () => {
    useUIStore.setState({ sidebarCollapsed: false })
    renderWithRouter('/users')

    const usersLink = screen.getByRole('link', { name: /users/i })
    expect(usersLink).toHaveAttribute('aria-current', 'page')
  })

  it('highlights todos route when active', () => {
    useUIStore.setState({ sidebarCollapsed: false })
    renderWithRouter('/todos')

    const todosLink = screen.getByRole('link', { name: /todos/i })
    expect(todosLink).toHaveAttribute('aria-current', 'page')
  })
})
