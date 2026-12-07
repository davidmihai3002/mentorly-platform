import type { MouseEvent } from 'react'
import { ROUTES, SITE_TEXT } from '@/constants'
import { SIGNUP_TEXT } from '../constants'

function handleLegalLinkClick(event: MouseEvent<HTMLAnchorElement>) {
  event.stopPropagation()
}

export function SignupTermsText() {
  return (
    <>
      {SIGNUP_TEXT.termsPrefix}{' '}
      <a
        href={ROUTES.terms}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-link underline underline-offset-4 transition-colors hover:text-primary"
        onClick={handleLegalLinkClick}
      >
        {SIGNUP_TEXT.termsLink}
        <span className="sr-only"> {SITE_TEXT.opensInNewTab}</span>
      </a>{' '}
      {SIGNUP_TEXT.termsMiddle}{' '}
      <a
        href={ROUTES.privacy}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-link underline underline-offset-4 transition-colors hover:text-primary"
        onClick={handleLegalLinkClick}
      >
        {SIGNUP_TEXT.privacyLink}
        <span className="sr-only"> {SITE_TEXT.opensInNewTab}</span>
      </a>
      .
    </>
  )
}
