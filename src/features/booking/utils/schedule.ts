import { MENTOR_SCHEDULES } from '@/constants'
import type { DirectoryMentor } from '@/types'
import type { BookingSelection, CalendarDay, TimeSlot } from '../types'
import {
  DAYS_PER_WEEK,
  formatMinutes,
  MINUTES_PER_HOUR,
  nowInTimeZone,
  parseIsoDate,
  startOfToday,
  toIsoDate,
  toMinutes,
} from '@/utils'
import { BOOKING_WINDOW_DAYS, daysBetween, isWithinBookingWindow } from './dates'
import { toSlotKey } from './slotKey'

const SLOT_MINUTES = 60
const NO_BOOKINGS: ReadonlySet<string> = new Set()

function isDemoBusy(date: Date, slotIndex: number): boolean {
  return date.getDate() % 2 === 1 && slotIndex === 1
}

function hasStarted(date: Date, startMinutes: number, now: Date): boolean {
  if (daysBetween(now, date) !== 0) return daysBetween(now, date) < 0
  return startMinutes <= now.getHours() * MINUTES_PER_HOUR + now.getMinutes()
}

export function getTimeSlots(
  mentor: DirectoryMentor,
  date: Date,
  booked: ReadonlySet<string> = NO_BOOKINGS,
  now: Date = nowInTimeZone(),
): readonly TimeSlot[] {
  const window = MENTOR_SCHEDULES[mentor.availability].find(
    (slot) => slot.weekday === date.getDay(),
  )
  if (!window) return []
  const iso = toIsoDate(date)
  const count = (toMinutes(window.end) - toMinutes(window.start)) / SLOT_MINUTES
  return Array.from({ length: count }, (_, index) => {
    const start = toMinutes(window.start) + index * SLOT_MINUTES
    const startTime = formatMinutes(start)
    return {
      start: startTime,
      end: formatMinutes(start + SLOT_MINUTES),
      isBusy:
        isDemoBusy(date, index) ||
        hasStarted(date, start, now) ||
        booked.has(toSlotKey(mentor.id, iso, startTime)),
    }
  })
}

export function isBookableDay(
  mentor: DirectoryMentor,
  date: Date,
  booked: ReadonlySet<string> = NO_BOOKINGS,
  today: Date = startOfToday(),
): boolean {
  return (
    isWithinBookingWindow(date, today) &&
    getTimeSlots(mentor, date, booked).some((slot) => !slot.isBusy)
  )
}

export function buildMonthGrid(
  mentor: DirectoryMentor,
  year: number,
  month: number,
  booked: ReadonlySet<string> = NO_BOOKINGS,
  today: Date = startOfToday(),
): readonly (CalendarDay | null)[] {
  const first = new Date(year, month, 1)
  const leadingBlanks = (first.getDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const days = Array.from({ length: daysInMonth }, (_, index) => {
    const date = new Date(year, month, index + 1)
    return {
      iso: toIsoDate(date),
      dayOfMonth: index + 1,
      isAvailable: isBookableDay(mentor, date, booked, today),
    }
  })
  return [...Array.from({ length: leadingBlanks }, () => null), ...days]
}

export function findFirstBookable(
  mentor: DirectoryMentor,
  booked: ReadonlySet<string> = NO_BOOKINGS,
  today: Date = startOfToday(),
): BookingSelection | undefined {
  for (let offset = 0; offset <= BOOKING_WINDOW_DAYS; offset += 1) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset)
    const slot = getTimeSlots(mentor, date, booked).find((candidate) => !candidate.isBusy)
    if (slot) return { date: toIsoDate(date), start: slot.start }
  }
  return undefined
}

export function parseSelection(
  mentor: DirectoryMentor,
  dateValue: string | null,
  startValue: string | null,
): BookingSelection | undefined {
  const date = parseIsoDate(dateValue)
  if (!date) return undefined
  const window = MENTOR_SCHEDULES[mentor.availability].find(
    (slot) => slot.weekday === date.getDay(),
  )
  if (!window || !startValue) return undefined
  const slotStarts = Array.from(
    { length: (toMinutes(window.end) - toMinutes(window.start)) / SLOT_MINUTES },
    (_, index) => formatMinutes(toMinutes(window.start) + index * SLOT_MINUTES),
  )
  return slotStarts.includes(startValue) ? { date: toIsoDate(date), start: startValue } : undefined
}

export function isSelectionBookable(
  mentor: DirectoryMentor,
  selection: BookingSelection,
  booked: ReadonlySet<string> = NO_BOOKINGS,
): boolean {
  const date = parseIsoDate(selection.date)
  if (!date || !isBookableDay(mentor, date, booked)) return false
  return getTimeSlots(mentor, date, booked).some(
    (slot) => slot.start === selection.start && !slot.isBusy,
  )
}

export function getFirstFreeStart(
  mentor: DirectoryMentor,
  iso: string,
  booked: ReadonlySet<string> = NO_BOOKINGS,
): string {
  const date = parseIsoDate(iso)
  const slots = date ? getTimeSlots(mentor, date, booked) : []
  return slots.find((slot) => !slot.isBusy)?.start ?? ''
}

export function getSlotEnd(start: string): string {
  return formatMinutes(toMinutes(start) + SLOT_MINUTES)
}

export function isSlotTaken(
  mentor: DirectoryMentor,
  selection: BookingSelection,
  booked: ReadonlySet<string> = NO_BOOKINGS,
): boolean {
  const date = parseIsoDate(selection.date)
  if (!date || hasStarted(date, toMinutes(selection.start), new Date())) return false
  return getTimeSlots(mentor, date, booked).some(
    (slot) => slot.start === selection.start && slot.isBusy,
  )
}
