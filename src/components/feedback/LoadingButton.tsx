import { cn } from 'cn'
import type { ComponentPropsWithoutRef, MouseEvent } from 'react'
import { ROUNDED_BUTTON_CLASS, ROUNDED_OUTLINE_CLASS, ROUNDED_PRIMARY_CLASS } from '@/constants'
import { Spinner } from './Spinner'

const VARIANT_CLASSES = { primary: ROUNDED_PRIMARY_CLASS, outline: ROUNDED_OUTLINE_CLASS } as const

const STATE_CLASS =
  'aria-busy:cursor-progress disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none'

type LoadingButtonProps = ComponentPropsWithoutRef<'button'> & {
  isLoading?: boolean
  loadingLabel: string
  variant?: keyof typeof VARIANT_CLASSES
}

export function LoadingButton({
  isLoading = false,
  loadingLabel,
  variant = 'primary',
  type = 'button',
  className,
  children,
  onClick,
  ...props
}: LoadingButtonProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (isLoading) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <button
      {...props}
      type={type}
      aria-busy={isLoading || undefined}
      aria-disabled={isLoading || undefined}
      onClick={handleClick}
      className={cn(ROUNDED_BUTTON_CLASS, VARIANT_CLASSES[variant], STATE_CLASS, className)}
    >
      <span className="grid">
        <span className={cn('col-start-1 row-start-1', isLoading && 'invisible')}>{children}</span>
        <span
          className={cn(
            'col-start-1 row-start-1 inline-flex items-center justify-center gap-2',
            !isLoading && 'invisible',
          )}
        >
          <Spinner size="sm" />
          {loadingLabel}
        </span>
      </span>
      <span role="status" className="sr-only">
        {isLoading ? loadingLabel : ''}
      </span>
    </button>
  )
}
