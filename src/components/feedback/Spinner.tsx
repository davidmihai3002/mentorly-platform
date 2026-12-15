import { cn } from 'cn'

const SPINNER_SIZES = { sm: 'size-4', md: 'size-5', lg: 'size-8' } as const

type SpinnerProps = {
  size?: keyof typeof SPINNER_SIZES
  label?: string
  className?: string
}

export function Spinner({ size = 'md', label, className }: SpinnerProps) {
  return (
    <span
      role={label ? 'status' : undefined}
      className={cn('inline-flex shrink-0', SPINNER_SIZES[size], className)}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="spinner-rotate size-full">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
        <path
          d="M21 12a9 9 0 0 0-9-9"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </svg>
      {label && <span className="sr-only">{label}</span>}
    </span>
  )
}
