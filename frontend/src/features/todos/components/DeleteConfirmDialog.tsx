import { useEffect, useId, useRef, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/components/Card'
import { Button } from '@/shared/components/Button'

type DeleteConfirmDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
  todoDescription: string
  isPending?: boolean
}

export function DeleteConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  todoDescription,
  isPending = false,
}: DeleteConfirmDialogProps) {
  const { t } = useTranslation()
  const titleId = useId()
  const descriptionId = useId()
  const cancelRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open) {
      cancelRef.current?.focus()
    }
  }, [open])

  if (!open) {
    return null
  }

  const handleClose = () => {
    if (!isPending) {
      onOpenChange(false)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      handleClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onKeyDown={handleKeyDown}>
      <div className="absolute inset-0 bg-black/40" onClick={handleClose} aria-hidden />
      <Card
        className="relative z-10 w-full max-w-md"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
      >
        <CardHeader>
          <CardTitle id={titleId}>{t('todos.deleteTitle')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p id={descriptionId} className="text-sm text-muted-foreground">
            {t('todos.deleteDescription', { description: todoDescription })}
          </p>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            ref={cancelRef}
            disabled={isPending}
          >
            {t('common.cancel')}
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={onConfirm}
            disabled={isPending}
          >
            {isPending ? t('todos.deleting') : t('todos.delete')}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
