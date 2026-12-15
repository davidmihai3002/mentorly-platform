import { getFirstName } from '@/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { DECLINED_TEST_CARD } from '../constants'
import { paymentSchema, type PaymentInput, type PaymentOutput } from '../schemas'
import type { CheckoutState } from '../types'

const CARD_LAST_DIGITS = 4

export function usePaymentForm(onPaid: (details: CheckoutState) => void, onDeclined: () => void) {
  const form = useForm<PaymentInput, unknown, PaymentOutput>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      email: '',
      cardholder: '',
      cardNumber: '',
      expiry: '',
      cvc: '',
      address: '',
      city: '',
      postalCode: '',
      country: 'RO',
      acceptTerms: false,
    },
  })

  const submit = form.handleSubmit((values) => {
    if (form.formState.isSubmitSuccessful) return
    if (values.cardNumber === DECLINED_TEST_CARD) {
      onDeclined()
      return
    }
    onPaid({
      email: values.email,
      firstName: getFirstName(values.cardholder),
      cardLast4: values.cardNumber.slice(-CARD_LAST_DIGITS),
    })
  })

  const { isSubmitting, isSubmitSuccessful } = form.formState

  return { form, submit, isProcessing: isSubmitting || isSubmitSuccessful }
}
