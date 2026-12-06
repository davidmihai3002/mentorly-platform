import { zodResolver } from '@hookform/resolvers/zod'
import type { FormEvent } from 'react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { contactSchema } from '../schemas'
import type { ContactFormInput, ContactFormOutput } from '../types'

const EMPTY_CONTACT_VALUES: ContactFormInput = {
  fullName: '',
  email: '',
  role: '',
  subject: '',
  message: '',
  consent: false,
}

export function useContactForm() {
  const [isSent, setIsSent] = useState(false)
  const form = useForm<ContactFormInput, unknown, ContactFormOutput>({
    resolver: zodResolver(contactSchema),
    defaultValues: EMPTY_CONTACT_VALUES,
  })

  const submit = (event: FormEvent<HTMLFormElement>) => {
    setIsSent(false)
    return form.handleSubmit(() => {
      setIsSent(true)
      form.reset(EMPTY_CONTACT_VALUES)
    })(event)
  }

  return { form, submit, isSent }
}
