import { formatDayRange, getWeekDates } from '@/utils'
import { DEMO_WEEK_ENTRIES, WEEK_DAY_LABELS } from '../constants'
import type { DashboardWeek } from '../types'

export function buildWeek(weekStart: Date): DashboardWeek {
  const dates = getWeekDates(weekStart)
  const lastDate = dates.at(-1) ?? weekStart
  return {
    title: formatDayRange(weekStart, lastDate),
    days: dates.map((date, index) => ({
      label: `${WEEK_DAY_LABELS[index] ?? ''} ${date.getDate()}`,
      entries: DEMO_WEEK_ENTRIES[index] ?? [],
    })),
  }
}
