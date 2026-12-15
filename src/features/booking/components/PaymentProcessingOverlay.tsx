import { Lock } from 'lucide-react'
import { Spinner } from '@/components'
import { PAYMENT_TEXT } from '../constants'

export function PaymentProcessingOverlay() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/40 px-4 backdrop-blur-[2px]">
      <div
        role="status"
        className="flex w-full max-w-[380px] flex-col items-center gap-3 rounded-[16px] border border-border bg-card px-6 py-8 text-center shadow-lg"
      >
        <Spinner size="lg" className="text-primary" />
        <p className="text-lg font-bold text-foreground">{PAYMENT_TEXT.processing}</p>
        <p className="text-sm text-muted-foreground">{PAYMENT_TEXT.processingNote}</p>
        <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <Lock aria-hidden="true" className="size-3.5" />
          {PAYMENT_TEXT.processingSecure}
        </p>
      </div>
    </div>
  )
}
