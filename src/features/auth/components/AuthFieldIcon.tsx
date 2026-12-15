import { cn } from 'cn'
import { CircleAlert } from 'lucide-react'

type AuthFieldIconProps = {
  className?: string
}

export function AuthFieldIcon({ className }: AuthFieldIconProps) {
  return (
    <CircleAlert
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-state-error',
        className,
      )}
    />
  )
}
