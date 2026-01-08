import { useEffect, useState, type FormEvent } from 'react'
import { Check, Pencil, Trash2, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import type { TodoRead } from '@/shared/api/generated/models'
import { Button } from '@/shared/components/Button'
import { Card, CardContent } from '@/shared/components/Card'
import { Input } from '@/shared/components/Input'
import { cn } from '@/lib/utils'
import { useTodosDeleteMutation, useTodosUpdateMutation } from '../hooks/use-todos'
import { DeleteConfirmDialog } from './DeleteConfirmDialog'

type TodoItemProps = {
  todo: TodoRead
}

const buildSchema = (requiredMessage: string, maxMessage: string) =>
  z.string().trim().min(1, requiredMessage).max(500, maxMessage)

export function TodoItem({ todo }: TodoItemProps) {
  const { t } = useTranslation()
  const updateMutation = useTodosUpdateMutation()
  const deleteMutation = useTodosDeleteMutation()
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.description)
  const [editError, setEditError] = useState<string | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    if (!isEditing) {
      setDraft(todo.description)
    }
  }, [isEditing, todo.description])

  const updateErrorMessage =
    editError ?? (updateMutation.isError ? t('todos.updateError') : null)
  const deleteErrorMessage = deleteMutation.isError ? t('todos.deleteError') : null
  const isBusy = updateMutation.isPending || deleteMutation.isPending

  const handleToggle = () => {
    updateMutation.reset()
    updateMutation.mutate(todo.id, { is_completed: !todo.is_completed })
  }

  const startEditing = () => {
    updateMutation.reset()
    setEditError(null)
    setDraft(todo.description)
    setIsEditing(true)
  }

  const cancelEditing = () => {
    setEditError(null)
    setIsEditing(false)
    setDraft(todo.description)
  }

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    updateMutation.reset()

    const schema = buildSchema(t('todos.validation.required'), t('todos.validation.max'))
    const result = schema.safeParse(draft)

    if (!result.success) {
      setEditError(result.error.errors[0]?.message ?? t('todos.validation.required'))
      return
    }

    const nextDescription = result.data
    if (nextDescription === todo.description) {
      cancelEditing()
      return
    }

    try {
      await updateMutation.mutateAsync(todo.id, { description: nextDescription })
      setEditError(null)
      setIsEditing(false)
    } catch {
      setEditError(t('todos.updateError'))
    }
  }

  const handleDelete = async () => {
    deleteMutation.reset()
    try {
      await deleteMutation.mutateAsync(todo.id)
      setIsDialogOpen(false)
    } catch {
      // Error message rendered below
    }
  }

  return (
    <>
      <Card>
        <CardContent className="py-4">
          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-3">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border border-input text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  checked={todo.is_completed}
                  onChange={handleToggle}
                  disabled={isBusy}
                  aria-label={
                    todo.is_completed ? t('todos.markIncomplete') : t('todos.markComplete')
                  }
                />
                <div className="flex-1">
                  <label htmlFor={`todo-edit-${todo.id}`} className="sr-only">
                    {t('todos.editLabel')}
                  </label>
                  <Input
                    id={`todo-edit-${todo.id}`}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    maxLength={500}
                    aria-invalid={Boolean(updateErrorMessage)}
                    aria-describedby={updateErrorMessage ? `todo-edit-error-${todo.id}` : undefined}
                    disabled={isBusy}
                    autoFocus
                  />
                </div>
              </div>

              {updateErrorMessage ? (
                <p
                  id={`todo-edit-error-${todo.id}`}
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {updateErrorMessage}
                </p>
              ) : null}

              <div className="flex flex-wrap gap-2">
                <Button type="submit" disabled={isBusy}>
                  <Check className="h-4 w-4" aria-hidden />
                  {t('todos.save')}
                </Button>
                <Button type="button" variant="outline" onClick={cancelEditing} disabled={isBusy}>
                  <X className="h-4 w-4" aria-hidden />
                  {t('common.cancel')}
                </Button>
              </div>
            </form>
          ) : (
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div className="flex flex-1 items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border border-input text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  checked={todo.is_completed}
                  onChange={handleToggle}
                  disabled={isBusy}
                  aria-label={
                    todo.is_completed ? t('todos.markIncomplete') : t('todos.markComplete')
                  }
                />
                <p
                  className={cn(
                    'text-sm leading-relaxed',
                    todo.is_completed && 'text-muted-foreground line-through'
                  )}
                >
                  {todo.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button type="button" variant="ghost" size="sm" onClick={startEditing}>
                  <Pencil className="h-4 w-4" aria-hidden />
                  {t('todos.edit')}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsDialogOpen(true)}
                >
                  <Trash2 className="h-4 w-4" aria-hidden />
                  {t('todos.delete')}
                </Button>
              </div>
            </div>
          )}

          {!isEditing && updateErrorMessage ? (
            <p role="alert" className="mt-3 text-sm text-destructive">
              {updateErrorMessage}
            </p>
          ) : null}

          {deleteErrorMessage ? (
            <p role="alert" className="mt-3 text-sm text-destructive">
              {deleteErrorMessage}
            </p>
          ) : null}
        </CardContent>
      </Card>

      <DeleteConfirmDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onConfirm={handleDelete}
        todoDescription={todo.description}
        isPending={deleteMutation.isPending}
      />
    </>
  )
}
