import { cn } from 'cn'
import { useId, type ComponentPropsWithoutRef } from 'react'
import { STATE_VARIANTS } from './feedback.styles'
import { StateIcon } from './StateIcon'

const FIELD_INPUT_CLASS =
  'h-10 w-full rounded-lg border border-input bg-card px-3 pr-10 text-sm text-foreground transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-state-info focus-visible:ring-3 focus-visible:ring-state-info/20 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground'

const FIELD_STATE_CLASSES = {
  error: 'border-state-error focus-visible:border-state-error focus-visible:ring-state-error/20',
  success:
    'border-state-success focus-visible:border-state-success focus-visible:ring-state-success/20',
} as const

type FormFieldProps = Omit<ComponentPropsWithoutRef<'input'>, 'id'> & {
  label: string
  error?: string
  success?: string
}

export function FormField({
  label,
  error,
  success,
  disabled,
  className,
  'aria-describedby': describedBy,
  ...props
}: FormFieldProps) {
  const inputId = useId()
  const messageId = useId()
  const state = error ? 'error' : success ? 'success' : undefined
  const message = error ?? success

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label
        htmlFor={inputId}
        className={cn('text-sm font-medium text-foreground', disabled && 'text-muted-foreground')}
      >
        {label}
      </label>
      <div className="relative">
        <input
          {...props}
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            [describedBy, message && messageId].filter(Boolean).join(' ') || undefined
          }
          className={cn(FIELD_INPUT_CLASS, state && FIELD_STATE_CLASSES[state])}
        />
        {state && (
          <StateIcon
            variant={state}
            className={cn(
              'pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2',
              STATE_VARIANTS[state].icon,
            )}
          />
        )}
      </div>
      <p
        id={messageId}
        aria-live="polite"
        className={cn('text-xs empty:hidden', state && STATE_VARIANTS[state].title)}
      >
        {message}
      </p>
    </div>
  )
}
