import { cn } from 'cn'
import { useState } from 'react'
import { MentorCard, MentorPreviewDialog } from '@/components'
import type { DirectoryMentor, Mentor } from '@/types'
import { getMentorProfilePath } from '@/utils'
import { SEARCH_TEXT } from '../constants'
import type { SearchStatus, ViewId } from '../types'
import { toSearchCard } from '../utils'
import { ResultsSkeleton } from './ResultsSkeleton'
import { SearchEmptyState } from './SearchEmptyState'
import { SearchErrorState } from './SearchErrorState'

type MentorResultsProps = {
  mentors: readonly DirectoryMentor[]
  view: ViewId
  status: SearchStatus
  onReset: () => void
  onRetry: () => void
}

export function MentorResults({ mentors, view, status, onReset, onRetry }: MentorResultsProps) {
  const [previewMentor, setPreviewMentor] = useState<Mentor | null>(null)
  if (status === 'loading') return <ResultsSkeleton view={view} />
  if (status === 'error') return <SearchErrorState onRetry={onRetry} />
  if (mentors.length === 0) return <SearchEmptyState onReset={onReset} />

  return (
    <>
      <MentorPreviewDialog mentor={previewMentor} onClose={() => setPreviewMentor(null)} />
      <ul className={cn('grid gap-4', view === 'grid' && 'sm:grid-cols-2')}>
        {mentors.map((mentor) => (
          <li key={mentor.id} className="flex flex-col">
            <MentorCard
              onApply={() => setPreviewMentor(mentor)}
              mentor={toSearchCard(mentor, view)}
              variant={view}
              headingLevel="h2"
              profileHref={getMentorProfilePath(mentor.id)}
              className="flex-1"
            />
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">
        {SEARCH_TEXT.showing(mentors.length, mentors.length)}
      </p>
    </>
  )
}
