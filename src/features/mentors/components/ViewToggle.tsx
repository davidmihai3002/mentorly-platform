import { cn } from 'cn'
import { LayoutGrid, List } from 'lucide-react'
import { RESULTS_CONTROL_CLASS, SEARCH_TEXT } from '../constants'
import type { ViewId } from '../types'

type ViewToggleProps = {
  view: ViewId
  onChange: (view: ViewId) => void
}

const VIEWS = [
  { id: 'grid', label: SEARCH_TEXT.grid, icon: LayoutGrid },
  { id: 'list', label: SEARCH_TEXT.list, icon: List },
] as const

export function ViewToggle({ view, onChange }: ViewToggleProps) {
  return (
    <div role="group" aria-label={SEARCH_TEXT.viewLabel} className="flex gap-1.5">
      {VIEWS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          aria-pressed={view === id}
          onClick={() => onChange(id)}
          className={cn(
            RESULTS_CONTROL_CLASS,
            'inline-flex items-center gap-1.5 font-medium transition-colors hover:bg-muted aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground',
          )}
        >
          <Icon aria-hidden="true" className="size-4" />
          {label}
        </button>
      ))}
    </div>
  )
}
