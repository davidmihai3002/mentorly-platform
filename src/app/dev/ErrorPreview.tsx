import { cn } from 'cn'
import { SearchX, ServerCrash } from 'lucide-react'
import {
  Alert,
  FormField,
  PageState,
  showToast,
  STATE_ACTION_CLASS,
  STATE_VARIANTS,
} from '@/components'
import {
  FEEDBACK_PREVIEW_TEXT as TEXT,
  PILL_OUTLINE_CLASS,
  ROUNDED_BUTTON_CLASS,
  ROUNDED_OUTLINE_CLASS,
  ROUNDED_PRIMARY_CLASS,
} from '@/constants'
import { ComponentsPreviewSection } from './ComponentsPreviewSection'

const PRIMARY_CLASS = cn(ROUNDED_BUTTON_CLASS, ROUNDED_PRIMARY_CLASS)
const OUTLINE_CLASS = cn(ROUNDED_BUTTON_CLASS, ROUNDED_OUTLINE_CLASS)

export function ErrorPreview() {
  function handleErrorToast() {
    showToast({
      variant: 'error',
      title: TEXT.errorToast.title,
      description: TEXT.errorToast.description,
      action: (
        <button type="button" className={cn(STATE_ACTION_CLASS, 'text-link')}>
          {TEXT.errorToast.action}
        </button>
      ),
    })
  }

  function handleSuccessToast() {
    showToast({ variant: 'success', ...TEXT.successToast })
  }

  return (
    <>
      <ComponentsPreviewSection title={TEXT.errorsTitle} variant="panel">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FormField label={TEXT.emailLabel} placeholder={TEXT.emailPlaceholder} type="email" />
          <FormField label={TEXT.emailLabel} defaultValue="maria@gmail" error={TEXT.emailInvalid} />
          <FormField
            label={TEXT.emailLabel}
            defaultValue="maria@gmail.com"
            success={TEXT.emailValid}
          />
          <FormField label={TEXT.emailLabel} defaultValue="maria@gmail.com" disabled />
        </div>
        <div className="grid gap-3 lg:grid-cols-2">
          {TEXT.alerts.map((alert) => (
            <Alert
              key={alert.title}
              variant={alert.variant}
              title={alert.title}
              description={alert.description}
              onClose={() => undefined}
              action={
                'action' in alert && (
                  <a
                    href="#"
                    className={cn(STATE_ACTION_CLASS, STATE_VARIANTS[alert.variant].title)}
                  >
                    {alert.action}
                  </a>
                )
              }
            />
          ))}
        </div>
      </ComponentsPreviewSection>

      <ComponentsPreviewSection title={TEXT.toastsTitle} variant="dashed">
        <div className="flex flex-wrap gap-3">
          <button type="button" className={PILL_OUTLINE_CLASS} onClick={handleErrorToast}>
            {TEXT.showErrorToast}
          </button>
          <button type="button" className={PILL_OUTLINE_CLASS} onClick={handleSuccessToast}>
            {TEXT.showSuccessToast}
          </button>
        </div>
      </ComponentsPreviewSection>

      <ComponentsPreviewSection title={TEXT.pageStatesTitle}>
        <div className="grid gap-4 lg:grid-cols-2">
          <PageState
            icon={SearchX}
            title={TEXT.emptyState.title}
            description={TEXT.emptyState.description}
            headingLevel={3}
            actions={
              <>
                <button type="button" className={PRIMARY_CLASS}>
                  {TEXT.emptyState.primary}
                </button>
                <button type="button" className={OUTLINE_CLASS}>
                  {TEXT.emptyState.secondary}
                </button>
              </>
            }
          />
          <PageState
            icon={ServerCrash}
            variant="error"
            title={TEXT.errorState.title}
            description={TEXT.errorState.description}
            headingLevel={3}
            actions={
              <>
                <button type="button" className={PRIMARY_CLASS}>
                  {TEXT.errorState.primary}
                </button>
                <button type="button" className={OUTLINE_CLASS}>
                  {TEXT.errorState.secondary}
                </button>
              </>
            }
          />
        </div>
      </ComponentsPreviewSection>
    </>
  )
}
