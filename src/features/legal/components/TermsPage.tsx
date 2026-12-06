import { TERMS_PAGE, TERMS_SECTION_IDS } from '../constants'
import { LegalPage } from './LegalPage'

export function TermsPage() {
  return <LegalPage content={TERMS_PAGE} sectionIds={TERMS_SECTION_IDS} />
}
