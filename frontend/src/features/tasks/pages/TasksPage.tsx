import { type FormEvent, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ListChecks, Trash2 } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/shared/components/Button'
import { Card, CardContent } from '@/shared/components/Card'
import { Input } from '@/shared/components/Input'
import { cn } from '@/lib/utils'
import {
  type Task,
  useTaskCreateMutation,
  useTaskDeleteMutation,
  useTaskUpdateMutation,
  useTasksQuery,
} from '../hooks/use-tasks'

const skeletonItems = Array.from({ length: 3 }, (_, index) => index)

export function TasksPage() {
  const { t } = useTranslation()
  const inputId = useId()
  const errorId = `${inputId}-error`
  const inputRef = useRef<HTMLInputElement>(null)

  const [description, setDescription] = useState('')
  const [inputError, setInputError] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  const tasksQuery = useTasksQuery()
  const createTaskMutation = useTaskCreateMutation()
  const updateTaskMutation = useTaskUpdateMutation()
  const deleteTaskMutation = useTaskDeleteMutation()

  const tasks = tasksQuery.data ?? []
  const showEmpty =
    !tasksQuery.isPending && !tasksQuery.isError && tasks.length === 0

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = description.trim()

    if (!trimmed) {
      setInputError(t('tasks.validation.empty'))
      return
    }

    setInputError(null)
    setActionError(null)

    createTaskMutation.mutate(trimmed, {
      onSuccess: () => {
        setDescription('')
        inputRef.current?.focus()
      },
      onError: () => {
        setActionError(t('tasks.errors.create'))
      },
    })
  }

  const handleToggle = (task: Task) => {
    setActionError(null)
    updateTaskMutation.mutate(
      { taskId: task.id, completed: !task.completed },
      {
        onError: () => {
          setActionError(t('tasks.errors.update'))
        },
      }
    )
  }

  const handleDelete = (task: Task) => {
    setActionError(null)
    deleteTaskMutation.mutate(task.id, {
      onError: () => {
        setActionError(t('tasks.errors.delete'))
      },
    })
  }

  const handleDismissError = () => {
    setActionError(null)
  }

  const handleRetry = () => {
    void tasksQuery.refetch()
  }

  return (
    <section className="px-6 py-8">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold">{t('tasks.title')}</h1>
        </header>

        {tasksQuery.isError ? (
          <Alert variant="destructive">
            <AlertTitle>{t('common.error')}</AlertTitle>
            <AlertDescription>
              <p>{t('tasks.errors.load')}</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={handleRetry}
              >
                {t('common.retry')}
              </Button>
            </AlertDescription>
          </Alert>
        ) : null}

        {actionError ? (
          <Alert variant="destructive">
            <AlertTitle>{t('common.error')}</AlertTitle>
            <AlertDescription>
              <p>{actionError}</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={handleDismissError}
              >
                {t('common.dismiss')}
              </Button>
            </AlertDescription>
          </Alert>
        ) : null}

        <form className="space-y-2" onSubmit={handleSubmit}>
          <label htmlFor={inputId} className="text-sm font-medium">
            {t('tasks.inputLabel')}
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              id={inputId}
              ref={inputRef}
              value={description}
              onChange={(event) => {
                setDescription(event.target.value)
                if (inputError && event.target.value.trim()) {
                  setInputError(null)
                }
              }}
              placeholder={t('tasks.inputPlaceholder')}
              aria-describedby={inputError ? errorId : undefined}
              aria-invalid={Boolean(inputError)}
              className={cn(
                inputError ? 'border-destructive focus-visible:ring-destructive/20' : ''
              )}
            />
            <Button type="submit" disabled={createTaskMutation.isPending}>
              {createTaskMutation.isPending ? t('tasks.adding') : t('tasks.add')}
            </Button>
          </div>
          {inputError ? (
            <p
              id={errorId}
              role="alert"
              aria-live="assertive"
              className="text-sm text-destructive"
            >
              {inputError}
            </p>
          ) : null}
        </form>

        {tasksQuery.isPending ? (
          <div className="space-y-3" aria-busy="true" aria-live="polite">
            {skeletonItems.map((item) => (
              <Card key={item} className="border-dashed py-0">
                <CardContent className="flex items-center gap-3 py-4">
                  <div className="h-4 w-4 rounded-sm bg-muted animate-pulse" />
                  <div className="h-4 flex-1 rounded bg-muted animate-pulse" />
                  <div className="h-8 w-8 rounded-md bg-muted animate-pulse" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : null}

        {showEmpty ? (
          <div className="rounded-xl border border-dashed bg-muted/30 p-10 text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-background">
              <ListChecks className="h-5 w-5 text-muted-foreground" aria-hidden />
            </div>
            <p className="text-sm font-medium text-foreground">
              {t('tasks.empty')}
            </p>
          </div>
        ) : null}

        {!tasksQuery.isPending && !tasksQuery.isError && tasks.length > 0 ? (
          <ul className="space-y-3" aria-live="polite">
            {tasks.map((task) => {
              const checkboxId = `task-${task.id}`
              const isUpdating =
                updateTaskMutation.isPending &&
                updateTaskMutation.variables?.taskId === task.id
              const isDeleting =
                deleteTaskMutation.isPending &&
                deleteTaskMutation.variables === task.id
              const isDisabled = isUpdating || isDeleting

              return (
                <li key={task.id}>
                  <Card
                    className={cn(
                      'py-0',
                      task.completed ? 'bg-muted/20' : ''
                    )}
                  >
                    <CardContent className="flex items-center justify-between gap-4 py-4">
                      <div className="flex flex-1 items-center gap-3">
                        <input
                          id={checkboxId}
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => handleToggle(task)}
                          aria-label={t('tasks.aria.toggle', {
                            description: task.description,
                          })}
                          className="h-4 w-4 rounded border border-input text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          disabled={isDisabled}
                          aria-busy={isUpdating}
                        />
                        <label
                          htmlFor={checkboxId}
                          className={cn(
                            'text-sm font-medium transition-colors',
                            task.completed
                              ? 'text-muted-foreground line-through'
                              : 'text-foreground'
                          )}
                        >
                          {task.description}
                        </label>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(task)}
                        aria-label={t('tasks.aria.delete', {
                          description: task.description,
                        })}
                        disabled={isDeleting}
                        aria-busy={isDeleting}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden />
                      </Button>
                    </CardContent>
                  </Card>
                </li>
              )
            })}
          </ul>
        ) : null}
      </div>
    </section>
  )
}
