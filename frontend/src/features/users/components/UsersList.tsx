import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card'
import { useUsersListQuery } from '../hooks/use-users'

interface UsersListProps {
  isAuthenticated: boolean
}

export function UsersList({ isAuthenticated }: UsersListProps) {
  const { t } = useTranslation()
  const usersListQuery = useUsersListQuery({ limit: 10, offset: 0 }, isAuthenticated)
  const users = usersListQuery.data?.items ?? []

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('users.listTitle')}</CardTitle>
      </CardHeader>
      <CardContent>
        {!isAuthenticated ? (
          <p className="text-sm text-muted-foreground">{t('users.signInPrompt')}</p>
        ) : usersListQuery.isError ? (
          <p className="text-sm text-destructive">{t('users.listError')}</p>
        ) : usersListQuery.isPending ? (
          <p className="text-sm text-muted-foreground">{t('common.loading')}</p>
        ) : users.length > 0 ? (
          <ul className="space-y-2 text-sm">
            {users.map((user) => (
              <li key={user.id} className="rounded-md border p-3">
                <p className="font-medium">{user.email}</p>
                <p className="text-muted-foreground">{user.id}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">{t('users.empty')}</p>
        )}
      </CardContent>
    </Card>
  )
}
