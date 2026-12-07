import { cn } from 'cn'
import { useId } from 'react'
import { AppLink } from '@/components/navigation'
import { ROUNDED_BUTTON_CLASS, ROUNDED_PRIMARY_CLASS, ROUTES } from '@/constants'
import type { LegalClosing } from '../types'

type LegalClosingCardProps = {
  closing: LegalClosing
}

export function LegalClosingCard({ closing }: LegalClosingCardProps) {
  const titleId = useId()

  return (
    <aside
      aria-labelledby={titleId}
      className="flex flex-col items-start gap-3 rounded-[16px] bg-selected p-6"
    >
      <h2 id={titleId} className="text-xl font-bold text-foreground">
        {closing.title}
      </h2>
      <p className="text-sm leading-[1.6] text-link-muted">{closing.text}</p>
      <AppLink
        to={ROUTES.contact}
        className={cn(ROUNDED_BUTTON_CLASS, ROUNDED_PRIMARY_CLASS, 'mt-1 min-h-10 px-10 text-sm')}
      >
        {closing.cta}
      </AppLink>
    </aside>
  )
}
