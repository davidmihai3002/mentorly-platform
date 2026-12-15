import { ServerCrash } from 'lucide-react'
import {
  AppLink,
  PageState,
  STATE_OUTLINE_BUTTON_CLASS,
  STATE_PRIMARY_BUTTON_CLASS,
} from '@/components'
import { ROUTES } from '@/constants'
import { SEARCH_TEXT } from '../constants'

type SearchErrorStateProps = {
  onRetry: () => void
}

export function SearchErrorState({ onRetry }: SearchErrorStateProps) {
  return (
    <div role="alert">
      <PageState
        icon={ServerCrash}
        variant="error"
        title={SEARCH_TEXT.errorTitle}
        description={SEARCH_TEXT.errorText}
        actions={
          <>
            <button type="button" onClick={onRetry} className={STATE_PRIMARY_BUTTON_CLASS}>
              {SEARCH_TEXT.retry}
            </button>
            <AppLink to={ROUTES.home} className={STATE_OUTLINE_BUTTON_CLASS}>
              {SEARCH_TEXT.backHome}
            </AppLink>
          </>
        }
      />
    </div>
  )
}
