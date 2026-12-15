import { cn } from 'cn'
import { ROUNDED_BUTTON_CLASS, ROUNDED_OUTLINE_CLASS, ROUNDED_PRIMARY_CLASS } from '@/constants'

export const STATE_VARIANTS = {
  error: {
    box: 'border-state-error-border bg-state-error-soft',
    icon: 'text-state-error',
    title: 'text-state-error-strong',
    bar: 'border-l-state-error',
    badge: 'bg-state-error-soft text-state-error',
  },
  warning: {
    box: 'border-state-warning-border bg-state-warning-soft',
    icon: 'text-state-warning',
    title: 'text-state-warning-strong',
    bar: 'border-l-state-warning',
    badge: 'bg-state-warning-soft text-state-warning',
  },
  success: {
    box: 'border-state-success-border bg-state-success-soft',
    icon: 'text-state-success',
    title: 'text-state-success-strong',
    bar: 'border-l-state-success',
    badge: 'bg-state-success-soft text-state-success',
  },
  info: {
    box: 'border-state-info-border bg-state-info-soft',
    icon: 'text-state-info',
    title: 'text-state-info-strong',
    bar: 'border-l-state-info',
    badge: 'bg-state-info-soft text-state-info',
  },
} as const

export type StateVariant = keyof typeof STATE_VARIANTS

export const STATE_PRIMARY_BUTTON_CLASS = cn(ROUNDED_BUTTON_CLASS, ROUNDED_PRIMARY_CLASS)

export const STATE_OUTLINE_BUTTON_CLASS = cn(ROUNDED_BUTTON_CLASS, ROUNDED_OUTLINE_CLASS)

export const CLOSE_BUTTON_CLASS =
  'inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none'

export const STATE_ACTION_CLASS =
  'mt-1 inline-flex rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none'
