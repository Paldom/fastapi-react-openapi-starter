// @ts-nocheck
import { describe, expect, it } from 'vitest'

import { cn } from './utils'

describe('cn', () => {
  it('merges class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar')
  })

  it('handles conditional classes', () => {
    const isActive = true
    const isInactive = false
    expect(cn('base', isActive && 'active', isInactive && 'inactive')).toBe('base active')
  })

  it('handles undefined and null values', () => {
    expect(cn('base', undefined, null, 'end')).toBe('base end')
  })

  it('handles empty strings', () => {
    expect(cn('base', '', 'end')).toBe('base end')
  })

  it('merges tailwind classes correctly', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4')
  })

  it('handles conflicting tailwind utilities', () => {
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500')
  })

  it('preserves non-conflicting tailwind utilities', () => {
    expect(cn('text-sm font-bold', 'text-lg')).toBe('font-bold text-lg')
  })

  it('handles array of classes', () => {
    expect(cn(['foo', 'bar'])).toBe('foo bar')
  })

  it('handles object syntax', () => {
    expect(cn({ active: true, disabled: false })).toBe('active')
  })

  it('handles mixed inputs', () => {
    expect(cn('base', ['array'], { object: true })).toBe('base array object')
  })

  it('returns empty string for no valid inputs', () => {
    expect(cn(false, null, undefined)).toBe('')
  })

  it('handles complex tailwind merging', () => {
    expect(cn('p-4 bg-blue-500 hover:bg-blue-600', 'p-2 bg-red-500')).toBe(
      'hover:bg-blue-600 p-2 bg-red-500'
    )
  })
})
