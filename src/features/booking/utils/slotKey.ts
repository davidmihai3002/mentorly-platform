export function toSlotKey(mentorId: string, date: string, start: string): string {
  return `${mentorId}|${date}|${start}`
}
