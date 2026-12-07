import { useMemo } from 'react'
import { nowInTimeZone } from '@/utils'
import { buildStats, buildUpcomingSessions, buildWeek, getDemoWeekStart } from '../utils'

export function useDashboardSchedule() {
  return useMemo(() => {
    const now = nowInTimeZone()
    const upcoming = buildUpcomingSessions(now)
    return { upcoming, stats: buildStats(upcoming), week: buildWeek(getDemoWeekStart(now)) }
  }, [])
}
