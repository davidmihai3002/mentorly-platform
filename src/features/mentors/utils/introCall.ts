import { WEEKDAY_NAMES } from '@/constants'
import {
  addMinutes,
  formatDayMonth,
  formatTimeRange,
  nextWeekdayDate,
  nowInTimeZone,
} from '@/utils'
import { INTRO_CALL_MINUTES } from '../constants'
import type { IntroSlot } from '../types'

function formatIntroTime(slot: IntroSlot): string {
  return formatTimeRange(slot.start, addMinutes(slot.start, INTRO_CALL_MINUTES))
}

export function formatIntroSlot(slot: IntroSlot): string {
  return `${WEEKDAY_NAMES[slot.weekday]}, ${formatIntroTime(slot)}`
}

export function nextIntroDate(slot: IntroSlot, today: Date = nowInTimeZone()): Date {
  return nextWeekdayDate(slot.weekday, slot.start, today)
}

export function formatIntroDate(slot: IntroSlot, today?: Date): string {
  const day = formatDayMonth(nextIntroDate(slot, today))
  return `${WEEKDAY_NAMES[slot.weekday]}, ${day} · ${formatIntroTime(slot)}`
}
