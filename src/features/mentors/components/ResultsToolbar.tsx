import { cn } from 'cn'
import { useId } from 'react'
import { Spinner } from '@/components'
import { RESULTS_CONTROL_CLASS, SEARCH_TEXT, SORT_OPTIONS } from '../constants'
import type { SearchStatus, SortId, ViewId } from '../types'
import { ViewToggle } from './ViewToggle'

const STATUS_TEXT = {
  loading: SEARCH_TEXT.searching,
  error: SEARCH_TEXT.loadFailed,
} as const

type ResultsToolbarProps = {
  count: number
  status: SearchStatus
  sort: SortId
  view: ViewId
  onSortChange: (sort: SortId) => void
  onViewChange: (view: ViewId) => void
}

export function ResultsToolbar({
  count,
  status,
  sort,
  view,
  onSortChange,
  onViewChange,
}: ResultsToolbarProps) {
  const sortId = useId()

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p
        role={status === 'error' ? undefined : 'status'}
        className={cn(
          'inline-flex items-center gap-2 text-sm font-semibold tracking-[-0.02em] text-foreground',
          status === 'error' && 'text-muted-foreground',
        )}
      >
        {status === 'loading' && <Spinner size="sm" className="text-primary" />}
        {status === 'ready' ? SEARCH_TEXT.resultCount(count) : STATUS_TEXT[status]}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor={sortId} className="sr-only">
          {SEARCH_TEXT.sortLabel}
        </label>
        <select
          id={sortId}
          value={sort}
          onChange={(event) =>
            onSortChange(
              SORT_OPTIONS.find((option) => option.value === event.target.value)?.value ??
                'relevance',
            )
          }
          className={RESULTS_CONTROL_CLASS}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ViewToggle view={view} onChange={onViewChange} />
      </div>
    </div>
  )
}
