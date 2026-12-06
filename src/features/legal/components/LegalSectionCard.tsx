import { cn } from 'cn'
import { LEGAL_CARD_CLASS, LEGAL_TOC_ID } from '../constants'
import type { LegalSection, LegalTone } from '../types'

type LegalSectionCardProps = {
  section: LegalSection
  backLabel: string
  tone: LegalTone
}

export function LegalSectionCard({ section, backLabel, tone }: LegalSectionCardProps) {
  const titleId = `${section.id}-title`

  return (
    <section
      id={section.id}
      aria-labelledby={titleId}
      className={cn(LEGAL_CARD_CLASS, 'flex scroll-mt-24 flex-col gap-4 p-5 sm:p-6')}
    >
      <h2 id={titleId} className="text-xl leading-[1.25] font-bold text-foreground">
        {section.title}
      </h2>
      {section.items.map((item) => (
        <div key={item.title} className="flex flex-col gap-1">
          <h3
            className={cn(
              'text-sm font-semibold',
              tone === 'brand' ? 'text-link' : 'text-foreground',
            )}
          >
            {item.title}
          </h3>
          <p className="text-sm leading-[1.6] whitespace-pre-line text-foreground">{item.text}</p>
        </div>
      ))}
      <a
        href={`#${LEGAL_TOC_ID}`}
        className="w-fit rounded-sm text-xs font-medium text-link hover:text-primary focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
      >
        {backLabel} <span aria-hidden="true">↑</span>
      </a>
    </section>
  )
}
