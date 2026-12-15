import { cn } from 'cn'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { STATE_VARIANTS, type StateVariant } from './feedback.styles'

type PageStateProps = {
  icon: LucideIcon
  variant?: StateVariant
  title: string
  description: string
  actions?: ReactNode
  headingLevel?: 1 | 2 | 3
  className?: string
}

export function PageState({
  icon: Icon,
  variant = 'info',
  title,
  description,
  actions,
  headingLevel = 2,
  className,
}: PageStateProps) {
  const Heading = `h${headingLevel}` as const

  return (
    <section
      className={cn(
        'flex flex-col items-center gap-3 rounded-[14px] border border-border bg-card px-6 py-12 text-center',
        className,
      )}
    >
      <span
        className={cn(
          'mb-1 inline-flex size-12 items-center justify-center rounded-full',
          STATE_VARIANTS[variant].badge,
        )}
      >
        <Icon aria-hidden="true" className="size-6" />
      </span>
      <Heading className="font-heading text-xl font-bold text-foreground">{title}</Heading>
      <p className="max-w-md text-sm text-muted-foreground">{description}</p>
      {actions && <div className="mt-2 flex flex-wrap justify-center gap-3">{actions}</div>}
    </section>
  )
}
