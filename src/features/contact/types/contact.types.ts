import type { LucideIcon } from 'lucide-react'
import type { z } from 'zod'
import type { contactSchema } from '../schemas'

export type ContactFormInput = z.input<typeof contactSchema>

export type ContactFormOutput = z.output<typeof contactSchema>

export type ContactChannel = {
  readonly id: string
  readonly icon: LucideIcon
  readonly label: string
  readonly value: string
  readonly href?: string
  readonly hint?: string
}
