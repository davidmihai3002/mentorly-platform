import { useState } from 'react'
import { FEEDBACK_PREVIEW_TEXT as TEXT, PILL_OUTLINE_CLASS, PILL_PRIMARY_CLASS } from '@/constants'
import { MentorResults, ResultsToolbar } from '@/features/mentors'
import { ComponentsPreviewSection } from './ComponentsPreviewSection'

type PreviewState = (typeof TEXT.searchStates)[number]['value']

export function SearchStatesPreview() {
  const [state, setState] = useState<PreviewState>('loading')
  const status = state === 'empty' ? 'ready' : state

  return (
    <ComponentsPreviewSection title={TEXT.searchStatesTitle} variant="dashed">
      <div role="group" aria-label={TEXT.searchStatesLabel} className="flex flex-wrap gap-2">
        {TEXT.searchStates.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={state === option.value}
            onClick={() => setState(option.value)}
            className={state === option.value ? PILL_PRIMARY_CLASS : PILL_OUTLINE_CLASS}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-4">
        <ResultsToolbar
          count={0}
          status={status}
          sort="relevance"
          view="grid"
          onSortChange={() => undefined}
          onViewChange={() => undefined}
        />
        <MentorResults
          mentors={[]}
          view="grid"
          status={status}
          onReset={() => undefined}
          onRetry={() => undefined}
        />
      </div>
    </ComponentsPreviewSection>
  )
}
