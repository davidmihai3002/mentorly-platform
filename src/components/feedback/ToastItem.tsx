import { cn } from 'cn'
import { useEffect } from 'react'
import { TOAST_DURATION_MS } from '@/constants'
import { CloseButton } from './CloseButton'
import { STATE_VARIANTS } from './feedback.styles'
import { StateIcon } from './StateIcon'
import { dismissToast, type ToastEntry } from './toastStore'

type ToastItemProps = {
  toast: ToastEntry
}

export function ToastItem({ toast }: ToastItemProps) {
  const styles = STATE_VARIANTS[toast.variant]
  const isPersistent = toast.variant === 'error' && Boolean(toast.action)

  useEffect(() => {
    if (isPersistent) return
    const timer = window.setTimeout(() => dismissToast(toast.id), TOAST_DURATION_MS)
    return () => window.clearTimeout(timer)
  }, [isPersistent, toast.id])

  return (
    <li
      className={cn(
        'pointer-events-auto flex w-full items-start gap-3 rounded-[10px] border border-l-4 border-border bg-card px-4 py-3 shadow-lg animate-in duration-(--motion-duration) fade-in-0 slide-in-from-bottom-2 sm:w-[360px]',
        styles.bar,
      )}
    >
      <StateIcon variant={toast.variant} className={cn('mt-0.5 size-5 shrink-0', styles.icon)} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">{toast.title}</p>
        {toast.description && <p className="text-sm text-muted-foreground">{toast.description}</p>}
        {toast.action}
      </div>
      <CloseButton onClick={() => dismissToast(toast.id)} />
    </li>
  )
}
