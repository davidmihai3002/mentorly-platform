import { useSyncExternalStore } from 'react'
import { getBookedSlots, subscribeToBookedSlots } from '../store'

export function useBookedSlots(): ReadonlySet<string> {
  return useSyncExternalStore(subscribeToBookedSlots, getBookedSlots)
}
