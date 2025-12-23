import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card'
import { useAuthMeQuery } from '../hooks/use-users'

interface UserProfileProps {
  isAuthenticated: boolean
}

export function UserProfile({ isAuthenticated }: UserProfileProps) {
  const { t } = useTranslation()
  const authMeQuery = useAuthMeQuery(isAuthenticated)

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('users.profileTitle')}</CardTitle>
      </CardHeader>
      <CardContent>
        {!isAuthenticated ? (
          <p className="text-sm text-muted-foreground">{t('users.signInPrompt')}</p>
        ) : authMeQuery.isError ? (
          <p className="text-sm text-destructive">{t('users.profileError')}</p>
        ) : authMeQuery.isPending ? (
          <p className="text-sm text-muted-foreground">{t('common.loading')}</p>
        ) : (
          <div className="space-y-1 text-sm">
            <p>{t('users.currentEmail', { email: authMeQuery.data?.email ?? '-' })}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
