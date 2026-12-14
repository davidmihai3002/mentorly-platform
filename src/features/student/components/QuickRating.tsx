import { useEffect, useRef, useState } from 'react'
import { ChoiceDialog } from '@/components'
import { QUICK_RATING_MAX, STUDENT_PROFILE_TEXT } from '../constants'
import { getQuickRating, saveQuickRating } from '../store'

const RATING_OPTIONS = Array.from({ length: QUICK_RATING_MAX }, (_, index) => {
  const stars = QUICK_RATING_MAX - index
  return {
    value: String(stars),
    label: STUDENT_PROFILE_TEXT.quickRatingValue(stars, QUICK_RATING_MAX),
    decoration: STUDENT_PROFILE_TEXT.quickRatingStars(stars, QUICK_RATING_MAX),
  }
})

type QuickRatingProps = {
  sessionTitle: string
  sessionKey: string
}

const RATING_DONE_CLASS =
  'text-[11px] font-medium text-success-foreground focus-visible:outline-none'

export function QuickRating({ sessionTitle, sessionKey }: QuickRatingProps) {
  const [rating, setRating] = useState(() => getQuickRating(sessionKey))
  const [hasJustRated, setHasJustRated] = useState(false)
  const doneRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (hasJustRated) doneRef.current?.focus()
  }, [hasJustRated])

  function handleRate(next: string) {
    saveQuickRating(sessionKey, next)
    setRating(next)
    setHasJustRated(true)
  }

  if (rating) {
    return (
      <p ref={doneRef} tabIndex={-1} role="status" className={RATING_DONE_CLASS}>
        {STUDENT_PROFILE_TEXT.quickRatingDone(rating, QUICK_RATING_MAX)}
      </p>
    )
  }

  return (
    <ChoiceDialog
      title={STUDENT_PROFILE_TEXT.quickRatingTitle}
      options={RATING_OPTIONS}
      value={rating}
      cancelLabel={STUDENT_PROFILE_TEXT.quickRatingCancel}
      onChange={handleRate}
      trigger={
        <button
          type="button"
          className="w-fit rounded-sm text-[11px] font-medium text-link hover:text-primary focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
        >
          {STUDENT_PROFILE_TEXT.quickRating}
          <span className="sr-only">{STUDENT_PROFILE_TEXT.quickRatingContext(sessionTitle)}</span>
        </button>
      }
    />
  )
}
