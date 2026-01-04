import { type FormEvent, useMemo, useRef, useState } from 'react'
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'
import { Button } from '@/shared/components/Button'
import { Input } from '@/shared/components/Input'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { TODO_DESCRIPTION_LIMIT } from '../constants'
import {
  useTodoCreateMutation,
  useTodoDeleteMutation,
  useTodoUpdateMutation,
  useTodosQuery,
} from '../hooks/use-todos'
import type { Todo } from '../types'

const getCheckboxId = (id: string) => `todo-checkbox-${id}`
const EMPTY_TODOS: Todo[] = []
const scheduleFocus = (callback: () => void) => {
  if (typeof window === 'undefined') {
    return
  }

  const raf = window.requestAnimationFrame ?? ((fn: () => void) => setTimeout(fn, 0))
  raf(callback)
}

const validateDescription = (value: string, t: (key: string) => string) => {
  const trimmed = value.trim()
  if (!trimmed) {
    return t('todos.validation.empty')
  }
  if (trimmed.length > TODO_DESCRIPTION_LIMIT) {
    return t('todos.validation.length')
  }
  return ''
}

export function TodosPage() {
  const { t } = useTranslation()
  const addInputRef = useRef<HTMLInputElement>(null)
  const [draft, setDraft] = useState('')
  const [draftError, setDraftError] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingValue, setEditingValue] = useState('')
  const [editError, setEditError] = useState('')
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)
  const [deleteFocusId, setDeleteFocusId] = useState<string | null>(null)

  const todosQuery = useTodosQuery()
  const createMutation = useTodoCreateMutation()
  const updateMutation = useTodoUpdateMutation()
  const deleteMutation = useTodoDeleteMutation()

  const todos = todosQuery.data ?? EMPTY_TODOS
  const totalCount = todos.length
  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos]
  )
  const pendingDeleteTodo = todos.find((todo) => todo.id === pendingDeleteId)

  const isBusy =
    todosQuery.isPending ||
    createMutation.isPending ||
    updateMutation.isPending ||
    deleteMutation.isPending

  const focusCheckbox = (id: string, fallback?: () => void) => {
    if (typeof document === 'undefined') {
      return
    }

    scheduleFocus(() => {
      const checkbox = document.getElementById(getCheckboxId(id))
      if (checkbox instanceof HTMLElement) {
        checkbox.focus()
        return
      }
      fallback?.()
    })
  }

  const handleDraftChange = (value: string) => {
    setDraft(value)
    if (draftError) {
      setDraftError('')
    }
    if (createMutation.isError) {
      createMutation.reset()
    }
  }

  const handleAddSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const error = validateDescription(draft, t)

    if (error) {
      setDraftError(error)
      return
    }

    try {
      await createMutation.mutateAsync({ description: draft.trim() })
      setDraft('')
      setDraftError('')
      scheduleFocus(() => addInputRef.current?.focus())
    } catch {
      setDraftError(t('common.error'))
    }
  }

  const startEditing = (todo: Todo) => {
    setEditingId(todo.id)
    setEditingValue(todo.description)
    setEditError('')
  }

  const cancelEditing = () => {
    if (editingId) {
      focusCheckbox(editingId)
    }
    setEditingId(null)
    setEditingValue('')
    setEditError('')
    updateMutation.reset()
  }

  const saveEditing = async () => {
    if (!editingId) {
      return
    }

    const error = validateDescription(editingValue, t)
    if (error) {
      setEditError(error)
      return
    }

    try {
      await updateMutation.mutateAsync({
        id: editingId,
        description: editingValue.trim(),
      })
      const savedId = editingId
      setEditingId(null)
      setEditingValue('')
      setEditError('')
      focusCheckbox(savedId)
    } catch {
      setEditError(t('common.error'))
    }
  }

  const handleToggle = async (todo: Todo) => {
    try {
      await updateMutation.mutateAsync({
        id: todo.id,
        completed: !todo.completed,
      })
    } catch {
      // Mutation error is surfaced via banner state.
    }
  }

  const handleDelete = (todoId: string) => {
    setPendingDeleteId(todoId)
    const index = todos.findIndex((todo) => todo.id === todoId)
    if (index === -1) {
      setDeleteFocusId(null)
      return
    }
    const nextTodo = todos[index + 1] ?? todos[index - 1]
    setDeleteFocusId(nextTodo ? nextTodo.id : null)
  }

  const confirmDelete = async () => {
    if (!pendingDeleteId) {
      return
    }

    const focusId = deleteFocusId
    try {
      await deleteMutation.mutateAsync({ id: pendingDeleteId })
      setPendingDeleteId(null)
      setDeleteFocusId(null)
      if (focusId) {
        focusCheckbox(focusId, () => addInputRef.current?.focus())
      } else {
        scheduleFocus(() => addInputRef.current?.focus())
      }
    } catch {
      // Leave dialog open to allow retry.
    }
  }

  const closeDeleteDialog = () => {
    setPendingDeleteId(null)
    setDeleteFocusId(null)
  }

  const renderTodoRow = (todo: Todo) => {
    const isEditing = editingId === todo.id
    const checkboxId = getCheckboxId(todo.id)
    const menuButtonLabel = t('todos.actions')

    return (
      <li
        key={todo.id}
        className={cn(
          'flex items-start justify-between gap-3 rounded-md border bg-card p-3 shadow-sm',
          todo.completed && !isEditing ? 'opacity-80' : ''
        )}
      >
        <div className="flex flex-1 items-start gap-3">
          <input
            id={checkboxId}
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-input text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            checked={todo.completed}
            onChange={() => handleToggle(todo)}
            disabled={isBusy || isEditing}
          />
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-2">
                <label htmlFor={`${checkboxId}-edit`} className="sr-only">
                  {t('todos.editLabel')}
                </label>
                <Input
                  id={`${checkboxId}-edit`}
                  value={editingValue}
                  onChange={(event) => {
                    setEditingValue(event.target.value)
                    if (editError) {
                      setEditError('')
                    }
                    if (updateMutation.isError) {
                      updateMutation.reset()
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault()
                      void saveEditing()
                    }
                    if (event.key === 'Escape') {
                      event.preventDefault()
                      cancelEditing()
                    }
                  }}
                  className="min-h-[2.5rem]"
                  disabled={updateMutation.isPending}
                  autoFocus
                />
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => void saveEditing()}
                    disabled={updateMutation.isPending}
                  >
                    {t('todos.save')}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={cancelEditing}
                  >
                    {t('todos.cancel')}
                  </Button>
                  {editError ? (
                    <span
                      className="text-xs text-destructive"
                      role="alert"
                    >
                      {editError}
                    </span>
                  ) : null}
                </div>
              </div>
            ) : (
              <label
                htmlFor={checkboxId}
                className={cn(
                  'block cursor-pointer break-words text-sm leading-relaxed',
                  todo.completed
                    ? 'text-muted-foreground line-through'
                    : 'text-foreground'
                )}
              >
                {todo.description}
              </label>
            )}
          </div>
        </div>

        {!isEditing ? (
          <details className="relative">
            <summary
              aria-label={menuButtonLabel}
              className="list-none rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <MoreHorizontal className="h-4 w-4" aria-hidden />
            </summary>
            <div className="absolute right-0 mt-2 w-32 rounded-md border bg-card p-1 text-card-foreground shadow-md">
              <button
                type="button"
                className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent"
                onClick={(event) => {
                  const details = event.currentTarget.closest('details')
                  if (details) {
                    details.removeAttribute('open')
                  }
                  startEditing(todo)
                }}
              >
                <Pencil className="h-4 w-4" aria-hidden />
                {t('todos.edit')}
              </button>
              <button
                type="button"
                className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-destructive hover:bg-destructive/10"
                onClick={(event) => {
                  const details = event.currentTarget.closest('details')
                  if (details) {
                    details.removeAttribute('open')
                  }
                  handleDelete(todo.id)
                }}
              >
                <Trash2 className="h-4 w-4" aria-hidden />
                {t('todos.delete')}
              </button>
            </div>
          </details>
        ) : null}
      </li>
    )
  }

  return (
    <section className="space-y-6 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{t('todos.title')}</h1>
        <p className="text-muted-foreground">{t('todos.subtitle')}</p>
        <p className="text-sm text-muted-foreground">
          {t('todos.count', { total: totalCount, completed: completedCount })}
        </p>
      </header>

      <form
        className="space-y-2"
        onSubmit={handleAddSubmit}
        aria-label={t('todos.addLabel')}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <div className="flex-1">
            <label htmlFor="todo-input" className="sr-only">
              {t('todos.addLabel')}
            </label>
            <Input
              id="todo-input"
              ref={addInputRef}
              placeholder={t('todos.addPlaceholder')}
              value={draft}
              onChange={(event) => handleDraftChange(event.target.value)}
              disabled={todosQuery.isPending}
              autoFocus
            />
            <div className="mt-1 flex items-center justify-between">
              <span
                className={cn(
                  'text-xs',
                  draft.length > TODO_DESCRIPTION_LIMIT
                    ? 'text-destructive'
                    : 'text-muted-foreground'
                )}
              >
                {draft.length}/{TODO_DESCRIPTION_LIMIT}
              </span>
              {draftError ? (
                <span className="text-xs text-destructive" role="alert">
                  {draftError}
                </span>
              ) : null}
            </div>
          </div>
          <Button type="submit" disabled={isBusy}>
            {createMutation.isPending
              ? t('todos.adding')
              : t('todos.add')}
          </Button>
        </div>
        {createMutation.isError && !draftError ? (
          <p className="text-xs text-destructive" role="alert">
            {t('common.error')}
          </p>
        ) : null}
      </form>

      {todosQuery.isPending ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={`todo-skeleton-${index}`}
              className="h-14 animate-pulse rounded-md border bg-muted/40"
            />
          ))}
        </div>
      ) : null}

      {todosQuery.isError ? (
        <div className="rounded-md border border-destructive bg-destructive/10 p-4 text-destructive">
          <p>{t('todos.error')}</p>
          <Button
            variant="outline"
            className="mt-3"
            onClick={() => void todosQuery.refetch()}
          >
            {t('common.retry')}
          </Button>
        </div>
      ) : null}

      {!todosQuery.isPending && !todosQuery.isError && todos.length === 0 ? (
        <div className="rounded-md border border-dashed border-muted-foreground/40 p-6 text-center text-muted-foreground">
          {t('todos.empty')}
        </div>
      ) : null}

      {!todosQuery.isPending && !todosQuery.isError && todos.length > 0 ? (
        <ul className="space-y-3" aria-live="polite">
          {todos.map(renderTodoRow)}
        </ul>
      ) : null}

      <ConfirmDialog
        open={Boolean(pendingDeleteTodo)}
        title={t('todos.deleteTitle')}
        description={t('todos.deleteDescription')}
        confirmLabel={t('todos.deleteConfirm')}
        cancelLabel={t('todos.cancel')}
        isConfirming={deleteMutation.isPending}
        onCancel={closeDeleteDialog}
        onConfirm={() => void confirmDelete()}
      />
    </section>
  )
}
