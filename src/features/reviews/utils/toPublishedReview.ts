import { formatMonthTitle } from '@/utils'
import type { ReviewOutput } from '../schemas'
import type { DetailedReview } from '../types'
import { toSortKey } from './toSortKey'

export function toPublishedReview(values: ReviewOutput, author: string, now: Date): DetailedReview {
  return {
    id: `own-${now.getTime()}`,
    author,
    date: formatMonthTitle(now.getFullYear(), now.getMonth()),
    sortKey: toSortKey(now),
    rating: values.overall,
    text: values.comment,
    scores: {
      clarity: values.clarity,
      empathy: values.empathy,
      structure: values.structure,
      usefulness: values.usefulness,
    },
    helpfulCount: 0,
    isOwn: true,
  }
}
