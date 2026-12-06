import { zodResolver } from '@hookform/resolvers/zod'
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

  const submit = form.handleSubmit(() => {
    setIsSent(true)
    form.reset(EMPTY_CONTACT_VALUES)
  })

  return { form, submit, isSent }
}
