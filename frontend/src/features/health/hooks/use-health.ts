import { useHealthLive, useHealthReady } from '@/shared/api/generated/health/health'

export function useHealthLiveQuery() {
  return useHealthLive()
}

export function useHealthReadyQuery() {
  return useHealthReady()
}
