import { WRITE_REVIEW_TEXT } from '../constants'

type ReviewAuthor = { firstName: string; lastName: string } | null | undefined

export function formatReviewAuthor(user: ReviewAuthor): string {
  if (!user) return WRITE_REVIEW_TEXT.anonymousAuthor
  const initial = user.lastName.trim().charAt(0)
  return initial ? `${user.firstName} ${initial}.` : user.firstName
}
