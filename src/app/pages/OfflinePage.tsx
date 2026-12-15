import { WifiOff } from 'lucide-react'
import { STATE_PRIMARY_BUTTON_CLASS, StatePage } from '@/components'
import { OFFLINE_TEXT } from '@/constants'

export function OfflinePage() {
  return (
    <StatePage
      icon={WifiOff}
      variant="warning"
      title={OFFLINE_TEXT.title}
      description={OFFLINE_TEXT.subtitle}
      actions={
        <button
          type="button"
          onClick={() => window.location.reload()}
          className={STATE_PRIMARY_BUTTON_CLASS}
        >
          {OFFLINE_TEXT.retry}
        </button>
      }
    />
  )
}
