import { cn } from 'cn'
import type { LegalTone } from '../types'

type LegalHeroProps = {
  titleId: string
  eyebrow: string
  title: string
  subtitle: string
  tone: LegalTone
}

export function LegalHero({ titleId, eyebrow, title, subtitle, tone }: LegalHeroProps) {
  return (
    <header className="flex flex-col gap-3">
      <p className="text-xs font-bold tracking-[0.08em] text-link uppercase">{eyebrow}</p>
      <h1
        id={titleId}
        className="text-[clamp(1.75rem,4vw,2.125rem)] leading-[1.15] font-bold text-balance text-foreground uppercase"
      >
        {title}
      </h1>
      <p
        className={cn(
          'max-w-[720px] text-base leading-[1.5]',
          tone === 'brand' ? 'text-link-muted' : 'text-muted-foreground',
        )}
      >
        {subtitle}
      </p>
    </header>
  )
}
