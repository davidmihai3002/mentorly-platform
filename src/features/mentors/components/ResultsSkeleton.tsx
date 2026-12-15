import { cn } from 'cn'
import { MentorCardSkeleton } from '@/components'
import { FEEDBACK_TEXT } from '@/constants'
import type { ViewId } from '../types'

const SKELETON_CARDS = [0, 1, 2, 3] as const

type ResultsSkeletonProps = {
  view: ViewId
}

export function ResultsSkeleton({ view }: ResultsSkeletonProps) {
  return (
    <div aria-busy="true">
      <span className="sr-only">{FEEDBACK_TEXT.loading}</span>
      <ul aria-hidden="true" className={cn('grid gap-4', view === 'grid' && 'sm:grid-cols-2')}>
        {SKELETON_CARDS.map((index) => (
          <li key={index}>
            <MentorCardSkeleton variant={view} />
          </li>
        ))}
      </ul>
    </div>
  )
}
