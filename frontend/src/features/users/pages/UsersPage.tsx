import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { RegisterForm, LoginForm, UserProfile, UsersList } from '../components'

export function UsersPage() {
  const { t } = useTranslation()
  const [token, setToken] = useState(() => {
    if (typeof window === 'undefined') {
      return ''
    }
    return localStorage.getItem('authToken') ?? ''
  })

  const handleLogin = (newToken: string) => {
    setToken(newToken)
  }

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken')
    }
    setToken('')
  }

  const isAuthenticated = Boolean(token)

  return (
    <section className="space-y-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{t('users.title')}</h1>
        <p className="text-muted-foreground">{t('users.subtitle')}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <RegisterForm />
        <LoginForm token={token} onLogin={handleLogin} onLogout={handleLogout} />
      </div>

      <UserProfile isAuthenticated={isAuthenticated} />
      <UsersList isAuthenticated={isAuthenticated} />
    </section>
  )
}
