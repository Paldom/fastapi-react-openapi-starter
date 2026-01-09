// @ts-nocheck
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

const changeLanguage = vi.fn()

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    i18n: { resolvedLanguage: 'en', changeLanguage },
  }),
}))

import { LanguageSwitcher } from './LanguageSwitcher'

describe('LanguageSwitcher', () => {
  it('renders language buttons', () => {
    render(<LanguageSwitcher />)

    expect(screen.getByRole('button', { name: /english/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /magyar/i })).toBeInTheDocument()
  })

  it('highlights active language', () => {
    render(<LanguageSwitcher />)

    const englishButton = screen.getByRole('button', { name: /english/i })
    const hungarianButton = screen.getByRole('button', { name: /magyar/i })

    expect(englishButton).toHaveClass('bg-primary')
    expect(hungarianButton).toHaveClass('bg-secondary')
  })

  it('switches language on click', async () => {
    const user = userEvent.setup()
    render(<LanguageSwitcher />)

    const hungarianButton = screen.getByRole('button', { name: /magyar/i })
    await user.click(hungarianButton)

    expect(changeLanguage).toHaveBeenCalledWith('hu')
  })
})
