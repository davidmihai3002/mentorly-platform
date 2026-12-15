import { z } from 'zod'
import { AUTH_ERRORS } from '../constants'

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, AUTH_ERRORS.emailRequired)
    .pipe(z.email(AUTH_ERRORS.loginEmailInvalid)),
  password: z.string().min(1, AUTH_ERRORS.loginPasswordRequired),
})
