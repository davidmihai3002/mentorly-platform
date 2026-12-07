import { useMemo } from 'react'
import { nowInTimeZone } from '@/utils'
import { buildStats, buildUpcomingSessions } from '../utils'

export function useDashboardSchedule() {
  return useMemo(() => {
    const upcoming = buildUpcomingSessions(nowInTimeZone())
    return { upcoming, stats: buildStats(upcoming) }
  }, [])
}
