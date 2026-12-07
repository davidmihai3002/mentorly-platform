import { PRIVACY_PAGE, PRIVACY_SECTION_IDS } from '../constants'
import { LegalPage } from './LegalPage'

export function PrivacyPage() {
  return <LegalPage content={PRIVACY_PAGE} sectionIds={PRIVACY_SECTION_IDS} />
}
