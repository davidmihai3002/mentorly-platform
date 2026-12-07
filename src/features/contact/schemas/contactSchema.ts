import { z } from 'zod'
import { CONTACT_ERRORS, CONTACT_LIMITS, CONTACT_ROLES } from '../constants'

const ROLE_VALUES = CONTACT_ROLES.map((role) => role.value)

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.nameMin, CONTACT_ERRORS.name)
    .max(CONTACT_LIMITS.nameMax, CONTACT_ERRORS.name),
  email: z.string().trim().pipe(z.email(CONTACT_ERRORS.email)),
  role: z.string().pipe(z.enum(ROLE_VALUES, CONTACT_ERRORS.role)),
  subject: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.subjectMin, CONTACT_ERRORS.subject)
    .max(CONTACT_LIMITS.subjectMax, CONTACT_ERRORS.subject),
  message: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.messageMin, CONTACT_ERRORS.message)
    .max(CONTACT_LIMITS.messageMax, CONTACT_ERRORS.message),
  consent: z.boolean().refine((value) => value, CONTACT_ERRORS.consent),
})
