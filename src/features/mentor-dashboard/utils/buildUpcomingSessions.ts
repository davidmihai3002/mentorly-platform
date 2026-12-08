import { SESSION_DURATION_MINUTES } from '@/constants'
import {
  addDays,
  addMinutes,
  DAYS_PER_WEEK,
  formatShortDayMonth,
  formatTimeRange,
  nextWeekdayDate,
  toIsoDate,
} from '@/utils'
import { DEMO_SESSION_WEEKDAY, DEMO_UPCOMING_SESSIONS } from '../constants'
import type { UpcomingSession } from '../types'

export function getDemoWeekStart(now: Date): Date {
  const firstStart = DEMO_UPCOMING_SESSIONS[0]?.start ?? '00:00'
  return nextWeekdayDate(DEMO_SESSION_WEEKDAY, firstStart, now)
}

export function buildUpcomingSessions(now: Date): readonly UpcomingSession[] {
  const weekStart = getDemoWeekStart(now)
  return DEMO_UPCOMING_SESSIONS.map((session) => {
    const date = addDays(weekStart, session.weekOffset * DAYS_PER_WEEK)
    const time = formatTimeRange(session.start, addMinutes(session.start, SESSION_DURATION_MINUTES))
    return {
      when: `${formatShortDayMonth(date)} · ${time}`,
      date: toIsoDate(date),
      student: session.student,
      topic: session.topic,
    }
  })
}
