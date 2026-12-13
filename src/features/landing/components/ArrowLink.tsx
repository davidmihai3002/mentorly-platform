import { AppLink, InfoDialog } from '@/components'
import { DialogClose } from '@/components/ui'
import { DIALOG_OUTLINE_CLASS, SITE_TEXT } from '@/constants'
import { ARROW_LINK_CLASS } from '../constants'
import type { ArrowLinkTarget } from '../types'

type ArrowLinkProps = {
  link: ArrowLinkTarget
  describedBy?: string
}

export function ArrowLink({ link, describedBy }: ArrowLinkProps) {
  const content = (
    <>
      {link.label} <span aria-hidden="true">→</span>
    </>
  )

  if (link.info) {
    return (
      <InfoDialog
        title={link.info.title}
        description={link.info.text}
        trigger={
          <button type="button" aria-describedby={describedBy} className={ARROW_LINK_CLASS}>
            {content}
          </button>
        }
        actions={<DialogClose className={DIALOG_OUTLINE_CLASS}>{SITE_TEXT.understood}</DialogClose>}
      />
    )
  }

  if (!link.to) {
    return <span className={ARROW_LINK_CLASS}>{content}</span>
  }

  return (
    <AppLink to={link.to} aria-describedby={describedBy} className={ARROW_LINK_CLASS}>
      {content}
    </AppLink>
  )
}
