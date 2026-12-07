import { useLocation } from 'react-router'
import { isRescheduleState } from '../utils'

export function useIsRescheduled(): boolean {
  const { state } = useLocation()
  return isRescheduleState(state)
}
