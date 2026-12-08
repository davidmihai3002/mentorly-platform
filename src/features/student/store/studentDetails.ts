import type { StudentDetails } from '../types'

let savedDetails: ReadonlyMap<string, StudentDetails> = new Map()

export function getSavedDetails(userId: string): StudentDetails | undefined {
  return savedDetails.get(userId)
}

export function saveDetails(userId: string, details: StudentDetails): void {
  savedDetails = new Map([...savedDetails, [userId, details]])
}
