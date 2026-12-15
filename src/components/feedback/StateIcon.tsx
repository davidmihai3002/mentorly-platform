import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react'
import type { StateVariant } from './feedback.styles'

const STATE_ICONS = {
  error: CircleAlert,
  warning: TriangleAlert,
  success: CircleCheck,
  info: Info,
} as const

type StateIconProps = {
  variant: StateVariant
  className?: string
}

export function StateIcon({ variant, className }: StateIconProps) {
  const Icon = STATE_ICONS[variant]
  return <Icon aria-hidden="true" className={className} />
}
