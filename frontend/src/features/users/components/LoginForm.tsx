import { type FormEvent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card'
import { Input } from '@/shared/components/Input'
import { Button } from '@/shared/components/Button'
import { useAuthTokenMutation } from '../hooks/use-users'

interface LoginFormProps {
  token: string
  onLogin: (token: string) => void
  onLogout: () => void
}

export function LoginForm({ token, onLogin, onLogout }: LoginFormProps) {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const authTokenMutation = useAuthTokenMutation()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (!email || !password) {
      setError(t('users.validation.login'))
      return
    }

    try {
      const tokenResponse = await authTokenMutation.mutateAsync({
        username: email,
        password,
      })
      if (typeof window !== 'undefined') {
        localStorage.setItem('authToken', tokenResponse.access_token)
      }
      onLogin(tokenResponse.access_token)
      setPassword('')
    } catch (err) {
      console.error('Failed to login', err)
      setError(t('users.loginError'))
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('users.loginTitle')}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium mb-2">
              {t('users.email')}
            </label>
            <Input
              id="login-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="username"
              required
            />
          </div>
          <div>
            <label htmlFor="login-password" className="block text-sm font-medium mb-2">
              {t('users.password')}
            </label>
            <Input
              id="login-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive"
            >
              {error}
            </div>
          )}

          <div className="flex flex-col gap-2">
            <Button type="submit" disabled={authTokenMutation.isPending}>
              {authTokenMutation.isPending ? t('users.signingIn') : t('users.signIn')}
            </Button>
            {token && (
              <Button type="button" variant="outline" onClick={onLogout}>
                {t('users.signOut')}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
