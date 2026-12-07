import { getSectionIds } from '../utils'
import { PRIVACY_SECTIONS } from './privacy.constants'
import { TERMS_SECTIONS } from './terms.constants'

export const TERMS_SECTION_IDS = getSectionIds(TERMS_SECTIONS)

export const PRIVACY_SECTION_IDS = getSectionIds(PRIVACY_SECTIONS)
