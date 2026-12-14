import type { DetailedReview } from '../types'

let publishedReviews: ReadonlyMap<string, readonly DetailedReview[]> = new Map()

export function getPublishedReviews(mentorId: string): readonly DetailedReview[] {
  return publishedReviews.get(mentorId) ?? []
}

export function publishReview(mentorId: string, review: DetailedReview): void {
  publishedReviews = new Map([
    ...publishedReviews,
    [mentorId, [review, ...getPublishedReviews(mentorId)]],
  ])
}
