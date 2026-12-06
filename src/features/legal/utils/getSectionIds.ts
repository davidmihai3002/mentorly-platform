import type { LegalSection } from '../types'

export function getSectionIds(sections: readonly LegalSection[]): readonly string[] {
  return sections.map((section) => section.id)
}
