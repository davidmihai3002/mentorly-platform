export type LegalItem = {
  readonly title: string
  readonly text: string
}

export type LegalSection = {
  readonly id: string
  readonly navLabel: string
  readonly title: string
  readonly items: readonly LegalItem[]
}

export type LegalTone = 'neutral' | 'brand'

export type LegalHelp = {
  readonly title: string
  readonly text: string
  readonly email: string
  readonly secondaryEmail?: string
  readonly phone?: string
  readonly phoneHref?: string
  readonly note?: string
  readonly cta?: string
}

export type LegalClosing = {
  readonly title: string
  readonly text: string
  readonly cta: string
}

export type LegalPageContent = {
  readonly pageTitle: string
  readonly eyebrow: string
  readonly title: string
  readonly subtitle: string
  readonly tocTitle: string
  readonly tocHint: string
  readonly backToToc: string
  readonly tone: LegalTone
  readonly sections: readonly LegalSection[]
  readonly help: LegalHelp
  readonly closing?: LegalClosing
}
