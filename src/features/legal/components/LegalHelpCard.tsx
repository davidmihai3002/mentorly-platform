import { useId } from 'react'
import { cn } from 'cn'
import { AppLink } from '@/components/navigation'
import { ROUNDED_BUTTON_CLASS, ROUNDED_PRIMARY_CLASS, ROUTES } from '@/constants'
import type { LegalHelp } from '../types'

type LegalHelpCardProps = {
  help: LegalHelp
}

const CONTACT_LINK_CLASS =
  'w-fit rounded-sm text-[13px] font-semibold text-link hover:text-primary focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none'

export function LegalHelpCard({ help }: LegalHelpCardProps) {
  const titleId = useId()
  const emails = [help.email, help.secondaryEmail].filter((email) => email !== undefined)

  return (
    <aside
      aria-labelledby={titleId}
      className="flex flex-col gap-2 rounded-[16px] border border-link/15 bg-selected p-4"
    >
      <h2 id={titleId} className="text-base font-semibold text-link">
        {help.title}
      </h2>
      <p className="text-[13px] leading-[1.45] text-link-muted">{help.text}</p>
      {emails.map((email) => (
        <a key={email} href={`mailto:${email}`} className={CONTACT_LINK_CLASS}>
          {email}
        </a>
      ))}
      {help.phone && help.phoneHref && (
        <a href={help.phoneHref} className={cn(CONTACT_LINK_CLASS, 'font-normal')}>
          {help.phone}
        </a>
      )}
      {help.note && <p className="text-[13px] font-medium text-foreground">{help.note}</p>}
      {help.cta && (
        <AppLink
          to={ROUTES.contact}
          className={cn(ROUNDED_BUTTON_CLASS, ROUNDED_PRIMARY_CLASS, 'mt-2 min-h-10 text-sm')}
        >
          {help.cta}
        </AppLink>
      )}
    </aside>
  )
}
