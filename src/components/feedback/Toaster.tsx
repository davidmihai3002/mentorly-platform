import { useSyncExternalStore } from 'react'
import { FEEDBACK_TEXT } from '@/constants'
import { getToasts, subscribeToasts } from './toastStore'
import { ToastItem } from './ToastItem'

export function Toaster() {
  const toasts = useSyncExternalStore(subscribeToasts, getToasts, getToasts)

  return (
    <section
      aria-label={FEEDBACK_TEXT.notifications}
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 left-4 z-50 sm:right-6 sm:bottom-6 sm:left-auto"
    >
      <ol className="flex flex-col items-end gap-3">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </ol>
    </section>
  )
}
