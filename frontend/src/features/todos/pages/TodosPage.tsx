import { useTranslation } from 'react-i18next'
import { TodoForm } from '../components/TodoForm'
import { TodoList } from '../components/TodoList'
import { useTodosListQuery } from '../hooks/use-todos'

export function TodosPage() {
  const { t } = useTranslation()
  const todosQuery = useTodosListQuery({ limit: 100, offset: 0 })
  const todos = todosQuery.data?.items ?? []

  return (
    <section className="space-y-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{t('todos.title')}</h1>
        <p className="text-muted-foreground">{t('todos.subtitle')}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <TodoList
          todos={todos}
          isLoading={todosQuery.isPending}
          isError={todosQuery.isError}
          onRetry={() => {
            void todosQuery.refetch()
          }}
        />
        <TodoForm />
      </div>
    </section>
  )
}
