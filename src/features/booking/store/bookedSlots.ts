import { toSlotKey } from '../utils'
import type { BookingSelection } from '../types'

type Listener = () => void

export const NO_BOOKED_SLOTS: ReadonlySet<string> = new Set()

let bookedSlots: ReadonlySet<string> = NO_BOOKED_SLOTS
const listeners = new Set<Listener>()

function update(next: ReadonlySet<string>): void {
  bookedSlots = next
  listeners.forEach((listener) => listener())
}

export function getBookedSlots(): ReadonlySet<string> {
  return bookedSlots
}

export function subscribeToBookedSlots(listener: Listener): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function bookSlot(mentorId: string, selection: BookingSelection): void {
  const key = toSlotKey(mentorId, selection.date, selection.start)
  if (bookedSlots.has(key)) return
  update(new Set([...bookedSlots, key]))
}

export function moveBooking(
  mentorId: string,
  previous: BookingSelection,
  next: BookingSelection,
): void {
  const previousKey = toSlotKey(mentorId, previous.date, previous.start)
  const nextKey = toSlotKey(mentorId, next.date, next.start)
  if (!bookedSlots.has(previousKey) && bookedSlots.has(nextKey)) return
  const kept = [...bookedSlots].filter((key) => key !== previousKey)
  update(new Set([...kept, nextKey]))
}
