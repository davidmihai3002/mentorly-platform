import { addDays, formatMonthTitle } from '@/utils'
import { REVIEW_LIMITS, REVIEW_SEEDS, SAMPLE_REVIEWS_START } from '../constants'
import type { CriterionId, DetailedReview, ReviewSeed } from '../types'

const DAYS_BETWEEN_REVIEWS = 6

function toSortKey(date: Date): number {
  return date.getFullYear() * 10_000 + (date.getMonth() + 1) * 100 + date.getDate()
}

function toScores(rating: number, index: number): Readonly<Record<CriterionId, number>> {
  if (rating === REVIEW_LIMITS.maxStars) {
    return { clarity: rating, empathy: rating, structure: rating, usefulness: rating }
  }
  const higher = rating + 1
  return index % 2 === 0
    ? { clarity: higher, empathy: rating, structure: rating, usefulness: rating }
    : { clarity: rating, empathy: higher, structure: rating, usefulness: higher }
}

function toReview(seed: ReviewSeed, index: number): DetailedReview {
  const start = new Date(
    SAMPLE_REVIEWS_START.year,
    SAMPLE_REVIEWS_START.month,
    SAMPLE_REVIEWS_START.day,
  )
  const date = addDays(start, -index * DAYS_BETWEEN_REVIEWS)
  return {
    ...seed,
    date: formatMonthTitle(date.getFullYear(), date.getMonth()),
    sortKey: toSortKey(date),
    scores: toScores(seed.rating, index),
  }
}

export function getMentorReviews(
  reviewCount: number = REVIEW_SEEDS.length,
): readonly DetailedReview[] {
  return REVIEW_SEEDS.slice(0, reviewCount).map(toReview)
}
