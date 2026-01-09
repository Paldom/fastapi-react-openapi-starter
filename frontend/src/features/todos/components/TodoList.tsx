import { useTranslation } from 'react-i18next'
import type { TodoRead } from '@/shared/api/generated/models'
import { Button } from '@/shared/components/Button'
import { EmptyState } from './EmptyState'
import { TodoItem } from './TodoItem'

type TodoListProps = {
  todos: TodoRead[]
  isLoading: boolean
  isError: boolean
  onRetry: () => void
}

export function TodoList({ todos, isLoading, isError, onRetry }: TodoListProps) {
  const { t } = useTranslation()

  if (isLoading) {
    return (
      <div className="rounded-md border border-dashed border-muted-foreground/40 p-6 text-muted-foreground">
        {t('common.loading')}
      </div>
    )
  }

  if (isError) {
    return (
      <div className="rounded-md border border-destructive bg-destructive/10 p-4 text-destructive">
        <p>{t('todos.listError')}</p>
        <Button variant="outline" className="mt-3" onClick={onRetry}>
          {t('common.retry')}
        </Button>
      </div>
    )
  }

  if (!todos.length) {
    return <EmptyState />
  }

  return (
    <ul className="space-y-3" aria-live="polite">
      {todos.map((todo) => (
        <li key={todo.id}>
          <TodoItem todo={todo} />
        </li>
      ))}
    </ul>
  )
}
