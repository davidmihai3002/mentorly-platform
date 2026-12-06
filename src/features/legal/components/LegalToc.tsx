import { cn } from 'cn'
import { formatPosition } from '@/utils'
import { LEGAL_CARD_CLASS, LEGAL_TOC_ID } from '../constants'
import type { LegalSection } from '../types'

type LegalTocProps = {
  title: string
  hint: string
  sections: readonly LegalSection[]
  activeId?: string
}

export function LegalToc({ title, hint, sections, activeId }: LegalTocProps) {
  return (
    <nav
      id={LEGAL_TOC_ID}
      aria-labelledby={`${LEGAL_TOC_ID}-title`}
      className={cn(LEGAL_CARD_CLASS, 'scroll-mt-24 p-4')}
    >
      <h2 id={`${LEGAL_TOC_ID}-title`} className="text-base font-semibold text-foreground">
        {title}
      </h2>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      <ol className="mt-3 flex flex-col gap-1">
        {sections.map((section, index) => {
          const isActive = section.id === activeId
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'flex gap-2.5 rounded-[8px] px-2 py-2 text-[13px] leading-[1.3] text-foreground transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none',
                  isActive && 'bg-selected font-semibold text-link',
                )}
              >
                <span className="text-xs font-bold text-link">{formatPosition(index + 1)}</span>
                {section.navLabel}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
