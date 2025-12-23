import { type FormEvent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card'
import { Input } from '@/shared/components/Input'
import { Button } from '@/shared/components/Button'
import { useUsersCreateMutation } from '../hooks/use-users'

export function RegisterForm() {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const createUserMutation = useUsersCreateMutation()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (!email || password.length < 8) {
      setError(t('users.validation.register'))
      return
    }

    try {
      await createUserMutation.mutateAsync({
        email,
        password,
      })
      setEmail('')
      setPassword('')
      setError(null)
    } catch (err) {
      console.error('Failed to create user', err)
      setError(t('users.createError'))
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('users.registerTitle')}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="register-email" className="block text-sm font-medium mb-2">
              {t('users.email')}
            </label>
            <Input
              id="register-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>
          <div>
            <label htmlFor="register-password" className="block text-sm font-medium mb-2">
              {t('users.password')}
            </label>
            <Input
              id="register-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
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

          {createUserMutation.isSuccess && (
            <output className="block rounded-md border border-primary bg-primary/10 p-3 text-sm text-primary">
              {t('users.createSuccess')}
            </output>
          )}

          <Button type="submit" disabled={createUserMutation.isPending} className="w-full">
            {createUserMutation.isPending ? t('users.creating') : t('users.create')}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
