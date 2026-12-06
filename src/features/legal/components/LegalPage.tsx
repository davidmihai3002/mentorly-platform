import { cn } from 'cn'
import { LAYOUT_CONTAINER_CLASS } from '@/constants'
import { useActiveSection } from '../hooks'
import type { LegalPageContent } from '../types'
import { LegalClosingCard } from './LegalClosingCard'
import { LegalHelpCard } from './LegalHelpCard'
import { LegalHero } from './LegalHero'
import { LegalSectionCard } from './LegalSectionCard'
import { LegalToc } from './LegalToc'

type LegalPageProps = {
  content: LegalPageContent
  sectionIds: readonly string[]
}

export function LegalPage({ content, sectionIds }: LegalPageProps) {
  const activeId = useActiveSection(sectionIds)

  return (
    <div className={cn(LAYOUT_CONTAINER_CLASS, 'flex flex-col gap-10 py-10 sm:py-14')}>
      <title>{content.pageTitle}</title>
      <LegalHero
        titleId="legal-title"
        eyebrow={content.eyebrow}
        title={content.title}
        subtitle={content.subtitle}
        tone={content.tone}
      />
      <div className="grid items-start gap-5 lg:grid-cols-[200px_minmax(0,1fr)]">
        <div className="flex flex-col gap-4 lg:sticky lg:top-24">
          <LegalToc
            title={content.tocTitle}
            hint={content.tocHint}
            sections={content.sections}
            activeId={activeId}
          />
          <LegalHelpCard help={content.help} />
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          {content.sections.map((section) => (
            <LegalSectionCard
              key={section.id}
              section={section}
              backLabel={content.backToToc}
              tone={content.tone}
            />
          ))}
          {content.closing && <LegalClosingCard closing={content.closing} />}
        </div>
      </div>
    </div>
  )
}
