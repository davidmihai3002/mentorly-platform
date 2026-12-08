export function isRescheduleState(state: unknown): boolean {
  return typeof state === 'object' && state !== null && 'isRescheduled' in state
}
