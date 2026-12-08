import { formatDayRange, parseIsoDate } from '@/utils'
import { DASHBOARD_TEXT, STATS, UPCOMING_STAT_POSITION } from '../constants'
import type { StatCard, UpcomingSession } from '../types'

function getUpcomingRange(sessions: readonly UpcomingSession[]): string {
  const first = parseIsoDate(sessions[0]?.date ?? null)
  const last = parseIsoDate(sessions.at(-1)?.date ?? null)
  return first && last ? formatDayRange(first, last) : ''
}

export function buildStats(sessions: readonly UpcomingSession[]): readonly StatCard[] {
  const upcomingStat: StatCard = {
    label: DASHBOARD_TEXT.upcomingStatLabel,
    value: String(sessions.length),
    detail: getUpcomingRange(sessions),
  }
  return [
    ...STATS.slice(0, UPCOMING_STAT_POSITION),
    upcomingStat,
    ...STATS.slice(UPCOMING_STAT_POSITION),
  ]
}
