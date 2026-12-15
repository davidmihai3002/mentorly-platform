import { useSyncExternalStore } from 'react'
import { getToasts, subscribeToasts } from './toastStore'
import { ToastItem } from './ToastItem'

const TOAST_LIST_CLASS = 'flex flex-col items-end gap-3'

export function Toaster() {
  const toasts = useSyncExternalStore(subscribeToasts, getToasts, getToasts)
  const errors = toasts.filter((toast) => toast.variant === 'error')
  const others = toasts.filter((toast) => toast.variant !== 'error')

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 left-4 z-50 flex flex-col gap-3 sm:right-6 sm:bottom-6 sm:left-auto">
      <ol aria-live="assertive" className={TOAST_LIST_CLASS}>
        {errors.map((toast) => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </ol>
      <ol aria-live="polite" className={TOAST_LIST_CLASS}>
        {others.map((toast) => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </ol>
    </div>
  )
}
