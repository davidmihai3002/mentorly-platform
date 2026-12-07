import { useId } from 'react'
import { AppLink } from '@/components/navigation'
import { ROUTES } from '@/constants'
import { CONTACT_TEXT } from '../constants'

export function ContactGeneralCard() {
  const titleId = useId()

  return (
    <aside
      aria-labelledby={titleId}
      className="flex flex-col gap-2 rounded-[16px] border border-link/15 bg-selected p-5"
    >
      <h3 id={titleId} className="text-[17px] font-bold text-foreground">
        {CONTACT_TEXT.generalTitle}
      </h3>
      <p className="text-sm leading-[1.45] text-link-muted">{CONTACT_TEXT.generalText}</p>
      <AppLink
        to={ROUTES.community}
        className="mt-2 w-fit rounded-sm text-sm font-medium text-primary hover:text-link focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
      >
        {CONTACT_TEXT.generalLink} <span aria-hidden="true">→</span>
      </AppLink>
    </aside>
  )
}
