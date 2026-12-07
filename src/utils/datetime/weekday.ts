import { MINUTES_PER_HOUR, toMinutes } from './time'

export const DAYS_PER_WEEK = 7

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

export function nextWeekdayDate(weekday: number, time: string, now: Date): Date {
  const dayOffset = (weekday - now.getDay() + DAYS_PER_WEEK) % DAYS_PER_WEEK
  const nowMinutes = now.getHours() * MINUTES_PER_HOUR + now.getMinutes()
  const hasPassedToday = dayOffset === 0 && toMinutes(time) <= nowMinutes
  return addDays(now, hasPassedToday ? DAYS_PER_WEEK : dayOffset)
}

export function getWeekDates(firstDay: Date): readonly Date[] {
  return Array.from({ length: DAYS_PER_WEEK }, (_, index) => addDays(firstDay, index))
}
