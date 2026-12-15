import { cn } from 'cn'
import type { ReactNode } from 'react'
import { CloseButton } from './CloseButton'
import { STATE_VARIANTS, type StateVariant } from './feedback.styles'
import { StateIcon } from './StateIcon'

type AlertProps = {
  variant: StateVariant
  title: string
  description?: ReactNode
  action?: ReactNode
  onClose?: () => void
  className?: string
}

export function Alert({ variant, title, description, action, onClose, className }: AlertProps) {
  const styles = STATE_VARIANTS[variant]

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'flex items-start gap-3 rounded-[10px] border px-4 py-3',
        styles.box,
        className,
      )}
    >
      <StateIcon variant={variant} className={cn('mt-0.5 size-5 shrink-0', styles.icon)} />
      <div className="min-w-0 flex-1">
        <p className={cn('text-sm font-semibold', styles.title)}>{title}</p>
        {description && <div className="text-sm text-foreground">{description}</div>}
        {action}
      </div>
      {onClose && <CloseButton onClick={onClose} />}
    </div>
  )
}
