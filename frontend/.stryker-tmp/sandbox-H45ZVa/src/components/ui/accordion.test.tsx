// @ts-nocheck
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './accordion'

describe('Accordion', () => {
  it('renders accordion items', () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Section 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    )

    expect(screen.getByText('Section 1')).toBeInTheDocument()
  })

  it('applies data-slot attributes', () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Trigger</AccordionTrigger>
          <AccordionContent>Content</AccordionContent>
        </AccordionItem>
      </Accordion>
    )

    expect(screen.getByRole('button', { name: /trigger/i })).toHaveAttribute(
      'data-slot',
      'accordion-trigger'
    )
  })

  it('expands and collapses on click', async () => {
    const user = userEvent.setup()

    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Toggle Section</AccordionTrigger>
          <AccordionContent>Hidden content</AccordionContent>
        </AccordionItem>
      </Accordion>
    )

    const trigger = screen.getByRole('button', { name: /toggle section/i })

    // Initially collapsed
    expect(trigger).toHaveAttribute('data-state', 'closed')

    // Expand
    await user.click(trigger)
    expect(trigger).toHaveAttribute('data-state', 'open')
    expect(screen.getByText('Hidden content')).toBeVisible()

    // Collapse
    await user.click(trigger)
    expect(trigger).toHaveAttribute('data-state', 'closed')
  })

  it('renders multiple items', () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>First</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Second</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Third</AccordionTrigger>
          <AccordionContent>Content 3</AccordionContent>
        </AccordionItem>
      </Accordion>
    )

    expect(screen.getByText('First')).toBeInTheDocument()
    expect(screen.getByText('Second')).toBeInTheDocument()
    expect(screen.getByText('Third')).toBeInTheDocument()
  })

  it('allows only one item open at a time in single mode', async () => {
    const user = userEvent.setup()

    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>First</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Second</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>
    )

    const firstTrigger = screen.getByRole('button', { name: /first/i })
    const secondTrigger = screen.getByRole('button', { name: /second/i })

    // Open first
    await user.click(firstTrigger)
    expect(firstTrigger).toHaveAttribute('data-state', 'open')
    expect(secondTrigger).toHaveAttribute('data-state', 'closed')

    // Open second (should close first)
    await user.click(secondTrigger)
    expect(firstTrigger).toHaveAttribute('data-state', 'closed')
    expect(secondTrigger).toHaveAttribute('data-state', 'open')
  })

  it('allows multiple items open in multiple mode', async () => {
    const user = userEvent.setup()

    render(
      <Accordion type="multiple">
        <AccordionItem value="item-1">
          <AccordionTrigger>First</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Second</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>
    )

    const firstTrigger = screen.getByRole('button', { name: /first/i })
    const secondTrigger = screen.getByRole('button', { name: /second/i })

    // Open both
    await user.click(firstTrigger)
    await user.click(secondTrigger)

    expect(firstTrigger).toHaveAttribute('data-state', 'open')
    expect(secondTrigger).toHaveAttribute('data-state', 'open')
  })

  it('applies custom className to AccordionItem', () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1" className="custom-item">
          <AccordionTrigger>Trigger</AccordionTrigger>
          <AccordionContent>Content</AccordionContent>
        </AccordionItem>
      </Accordion>
    )

    const item = screen.getByRole('button', { name: /trigger/i }).closest('[data-slot="accordion-item"]')
    expect(item).toHaveClass('custom-item')
  })

  it('applies custom className to AccordionTrigger', () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger className="custom-trigger">Trigger</AccordionTrigger>
          <AccordionContent>Content</AccordionContent>
        </AccordionItem>
      </Accordion>
    )

    expect(screen.getByRole('button', { name: /trigger/i })).toHaveClass('custom-trigger')
  })

  it('applies custom className to AccordionContent', async () => {
    const user = userEvent.setup()

    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Trigger</AccordionTrigger>
          <AccordionContent className="custom-content">Content</AccordionContent>
        </AccordionItem>
      </Accordion>
    )

    await user.click(screen.getByRole('button', { name: /trigger/i }))

    const contentWrapper = screen.getByText('Content')
    expect(contentWrapper).toHaveClass('custom-content')
  })
})
