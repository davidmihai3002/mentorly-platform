import { SHORT_MONTH_NAMES, WEEKDAY_NAMES } from '@/constants'
import type { WeeklySlot } from '@/types'
import {
  addDays,
  addMinutes,
  DAYS_PER_WEEK,
  formatLongDate,
  formatTimeRange,
  nextWeekdayDate,
  toIsoDate,
} from '@/utils'
import { DEMO_SESSION_TITLES, SESSION_DURATION_MINUTES, STUDENT_PROFILE_TEXT } from '../constants'
import type { SessionEntry } from '../types'

function toDayParts(date: Date): Pick<SessionEntry, 'day' | 'month'> {
  return { day: String(date.getDate()), month: SHORT_MONTH_NAMES[date.getMonth()] ?? '' }
}

export function buildSessionHistory(
  slot: WeeklySlot | undefined,
  now: Date,
): readonly SessionEntry[] {
  if (!slot) return []
  const time = formatTimeRange(slot.start, addMinutes(slot.start, SESSION_DURATION_MINUTES))
  const weekday = WEEKDAY_NAMES[slot.weekday]
  const upcomingDate = nextWeekdayDate(slot.weekday, slot.start, now)
  const completedDate = addDays(upcomingDate, -DAYS_PER_WEEK)

  return [
    {
      ...toDayParts(upcomingDate),
      title: DEMO_SESSION_TITLES.upcoming,
      meta: `${weekday} · ${time} · ${STUDENT_PROFILE_TEXT.sessionOnline}`,
      upcoming: {
        date: toIsoDate(upcomingDate),
        start: slot.start,
        label: `${formatLongDate(upcomingDate)} · ${time}`,
      },
    },
    {
      ...toDayParts(completedDate),
      title: DEMO_SESSION_TITLES.completed,
      meta: `${weekday} · ${time} · ${STUDENT_PROFILE_TEXT.sessionCompleted}`,
      isRateable: true,
    },
  ]
}
