import { Activity, Database } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { StatusCard } from '../components/StatusCard'
import { useHealthLiveQuery, useHealthReadyQuery } from '../hooks/use-health'
import { Button } from '@/shared/components/Button'

export function HealthPage() {
  const { t } = useTranslation()
  const liveQuery = useHealthLiveQuery()
  const readyQuery = useHealthReadyQuery()

  const isPending = liveQuery.isPending || readyQuery.isPending
  const isError = liveQuery.isError || readyQuery.isError

  const formatStatus = (status?: string) =>
    status === 'ok' ? t('health.ok') : t('health.notOk')

  const retry = () => {
    void liveQuery.refetch()
    void readyQuery.refetch()
  }

  return (
    <section className="p-8">
      <header className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold">{t('health.title')}</h1>
        <p className="text-muted-foreground">{t('health.subtitle')}</p>
      </header>

      {isPending ? (
        <div className="rounded-md border border-dashed border-muted-foreground/40 p-6 text-muted-foreground">
          {t('common.loading')}
        </div>
      ) : null}

      {isError ? (
        <div className="mt-4 rounded-md border border-destructive bg-destructive/10 p-4 text-destructive">
          <p>{t('health.error')}</p>
          <Button variant="outline" className="mt-3" onClick={retry}>
            {t('common.retry')}
          </Button>
        </div>
      ) : null}

      {!isPending && !isError ? (
        <div className="grid gap-4 md:grid-cols-2">
          <StatusCard
            title={t('health.live')}
            value={formatStatus(liveQuery.data?.status)}
            icon={Activity}
          />
          <StatusCard
            title={t('health.ready')}
            value={formatStatus(readyQuery.data?.status)}
            icon={Database}
          />
        </div>
      ) : null}
    </section>
  )
}
