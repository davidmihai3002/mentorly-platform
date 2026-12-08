import { useEffect } from 'react'
import { bookSlot, moveBooking } from '../store'
import type { BookingSelection } from '../types'

type RecordBookingOptions = {
  mentorId?: string
  selection?: BookingSelection
  previous?: BookingSelection
  isConfirmed: boolean
}

export function useRecordBooking({
  mentorId,
  selection,
  previous,
  isConfirmed,
}: RecordBookingOptions): void {
  useEffect(() => {
    if (!isConfirmed || !mentorId || !selection) return
    if (previous) moveBooking(mentorId, previous, selection)
    else bookSlot(mentorId, selection)
  }, [isConfirmed, mentorId, selection, previous])
}
