import { useTranslation } from 'react-i18next'
import { defaultLocale, locales, type Locale } from '@/i18n/config'
import { Button } from './Button'

export function LanguageSwitcher() {
  const { i18n } = useTranslation()

  const labels: Record<Locale, string> = {
    en: 'English',
    hu: 'Magyar',
  }

  const languages = locales.map((code) => ({
    code,
    label: labels[code] ?? code,
  }))

  return (
    <div className="flex gap-2">
      {languages.map(({ code, label }) => (
        <Button
          key={code}
          variant={(i18n.resolvedLanguage ?? defaultLocale) === code ? 'default' : 'secondary'}
          size="sm"
          onClick={() => i18n.changeLanguage(code)}
        >
          {label}
        </Button>
      ))}
    </div>
  )
}
