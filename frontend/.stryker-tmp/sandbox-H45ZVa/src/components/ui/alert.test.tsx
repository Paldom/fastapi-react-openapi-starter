// @ts-nocheck
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Alert, AlertTitle, AlertDescription } from './alert'

describe('Alert', () => {
  it('renders with children', () => {
    render(<Alert>Alert content</Alert>)
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText('Alert content')).toBeInTheDocument()
  })

  it('applies data-slot attribute', () => {
    render(<Alert>Content</Alert>)
    expect(screen.getByRole('alert')).toHaveAttribute('data-slot', 'alert')
  })

  it('applies default variant', () => {
    render(<Alert>Default</Alert>)
    expect(screen.getByRole('alert')).toHaveClass('bg-card')
  })

  it('applies destructive variant', () => {
    render(<Alert variant="destructive">Destructive</Alert>)
    expect(screen.getByRole('alert')).toHaveClass('text-destructive')
  })

  it('applies custom className', () => {
    render(<Alert className="custom-alert">Content</Alert>)
    expect(screen.getByRole('alert')).toHaveClass('custom-alert')
  })
})

describe('AlertTitle', () => {
  it('renders with children', () => {
    render(<AlertTitle>Title</AlertTitle>)
    expect(screen.getByText('Title')).toBeInTheDocument()
  })

  it('applies data-slot attribute', () => {
    render(<AlertTitle>Title</AlertTitle>)
    expect(screen.getByText('Title')).toHaveAttribute('data-slot', 'alert-title')
  })

  it('applies custom className', () => {
    render(<AlertTitle className="custom-title">Title</AlertTitle>)
    expect(screen.getByText('Title')).toHaveClass('custom-title')
  })
})

describe('AlertDescription', () => {
  it('renders with children', () => {
    render(<AlertDescription>Description</AlertDescription>)
    expect(screen.getByText('Description')).toBeInTheDocument()
  })

  it('applies data-slot attribute', () => {
    render(<AlertDescription>Description</AlertDescription>)
    expect(screen.getByText('Description')).toHaveAttribute('data-slot', 'alert-description')
  })

  it('applies custom className', () => {
    render(<AlertDescription className="custom-desc">Description</AlertDescription>)
    expect(screen.getByText('Description')).toHaveClass('custom-desc')
  })
})

describe('Alert composition', () => {
  it('renders complete alert with title and description', () => {
    render(
      <Alert>
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription>This is a warning message</AlertDescription>
      </Alert>
    )

    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText('Warning')).toBeInTheDocument()
    expect(screen.getByText('This is a warning message')).toBeInTheDocument()
  })

  it('renders destructive alert with icon', () => {
    render(
      <Alert variant="destructive">
        <svg data-testid="icon" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Something went wrong</AlertDescription>
      </Alert>
    )

    expect(screen.getByRole('alert')).toHaveClass('text-destructive')
    expect(screen.getByTestId('icon')).toBeInTheDocument()
    expect(screen.getByText('Error')).toBeInTheDocument()
    expect(screen.getByText('Something went wrong')).toBeInTheDocument()
  })
})
