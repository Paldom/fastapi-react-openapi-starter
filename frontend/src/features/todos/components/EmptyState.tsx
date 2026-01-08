import { ClipboardList } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/shared/components/Card'

export function EmptyState() {
  const { t } = useTranslation()

  return (
    <Card className="flex flex-col items-center justify-center gap-2 border-dashed p-8 text-center">
      <ClipboardList className="h-8 w-8 text-muted-foreground" aria-hidden />
      <p className="text-lg font-semibold">{t('todos.emptyTitle')}</p>
      <p className="text-sm text-muted-foreground">{t('todos.emptyDescription')}</p>
    </Card>
  )
}
