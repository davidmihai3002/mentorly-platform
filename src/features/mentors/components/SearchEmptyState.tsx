import { SearchX } from 'lucide-react'
import {
  AppLink,
  PageState,
  STATE_OUTLINE_BUTTON_CLASS,
  STATE_PRIMARY_BUTTON_CLASS,
} from '@/components'
import { ROUTES } from '@/constants'
import { SEARCH_TEXT } from '../constants'

type SearchEmptyStateProps = {
  onReset: () => void
}

export function SearchEmptyState({ onReset }: SearchEmptyStateProps) {
  return (
    <PageState
      icon={SearchX}
      title={SEARCH_TEXT.emptyTitle}
      description={SEARCH_TEXT.emptyText}
      actions={
        <>
          <button type="button" onClick={onReset} className={STATE_PRIMARY_BUTTON_CLASS}>
            {SEARCH_TEXT.resetFilters}
          </button>
          <AppLink to={ROUTES.quiz} className={STATE_OUTLINE_BUTTON_CLASS}>
            {SEARCH_TEXT.takeQuiz}
          </AppLink>
        </>
      }
    />
  )
}
