// @ts-nocheck
import { renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const mockOn = vi.fn()
const mockOff = vi.fn()
const mockDir = vi.fn(() => 'ltr')

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    i18n: {
      resolvedLanguage: 'en',
      dir: mockDir,
      on: mockOn,
      off: mockOff,
    },
  }),
}))

import { useLanguageEffect } from './useLanguageEffect'

describe('useLanguageEffect', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    document.documentElement.lang = ''
    document.documentElement.dir = ''
  })

  it('sets lang attribute on document', () => {
    renderHook(() => useLanguageEffect())

    expect(document.documentElement.lang).toBe('en')
  })

  it('sets dir attribute on document', () => {
    renderHook(() => useLanguageEffect())

    expect(document.documentElement.dir).toBe('ltr')
  })

  it('registers languageChanged listener', () => {
    renderHook(() => useLanguageEffect())

    expect(mockOn).toHaveBeenCalledWith('languageChanged', expect.any(Function))
  })

  it('unregisters listener on unmount', () => {
    const { unmount } = renderHook(() => useLanguageEffect())

    unmount()

    expect(mockOff).toHaveBeenCalledWith('languageChanged', expect.any(Function))
  })

  it('uses same callback for on and off', () => {
    const { unmount } = renderHook(() => useLanguageEffect())

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const onCallback = mockOn.mock.calls[0][1]
    unmount()
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const offCallback = mockOff.mock.calls[0][1]

    expect(onCallback).toBe(offCallback)
  })
})
