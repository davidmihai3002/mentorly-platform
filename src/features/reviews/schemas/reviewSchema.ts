import { z } from 'zod'
import { REVIEW_LIMITS, WRITE_REVIEW_TEXT } from '../constants'
import { textLength } from '../utils'

const starsSchema = z.coerce
  .number(WRITE_REVIEW_TEXT.ratingRequired)
  .int()
  .min(1, WRITE_REVIEW_TEXT.ratingRequired)
  .max(REVIEW_LIMITS.maxStars, WRITE_REVIEW_TEXT.ratingRequired)

export const reviewSchema = z.object({
  overall: starsSchema,
  clarity: starsSchema,
  empathy: starsSchema,
  structure: starsSchema,
  usefulness: starsSchema,
  comment: z
    .string()
    .trim()
    .min(REVIEW_LIMITS.minComment, {
      error: (issue) =>
        WRITE_REVIEW_TEXT.commentTooShort(textLength(issue.input), REVIEW_LIMITS.minComment),
    })
    .max(REVIEW_LIMITS.maxComment, {
      error: (issue) =>
        WRITE_REVIEW_TEXT.commentTooLong(textLength(issue.input), REVIEW_LIMITS.maxComment),
    }),
  consent: z.boolean().refine((value) => value, WRITE_REVIEW_TEXT.consentRequired),
})

export type ReviewInput = z.input<typeof reviewSchema>
export type ReviewOutput = z.output<typeof reviewSchema>
