import { cn } from 'cn'
import { CreditCard } from 'lucide-react'
import { useState } from 'react'
import {
  Alert,
  AppLink,
  STATE_OUTLINE_BUTTON_CLASS,
  STATE_PRIMARY_BUTTON_CLASS,
} from '@/components'
import { ROUTES } from '@/constants'
import { formatLongDate, nowInTimeZone, parseIsoDate } from '@/utils'
import {
  BOOKING_CARD_CLASS,
  CONFIRMATION_TEXT,
  PAYMENT_FAILED_TEXT,
  PAYMENT_HOLD_MINUTES,
} from '../constants'
import { useBookingContext } from '../hooks'
import { buildBookingPath, getSessionTopic, getSlotEnd } from '../utils'
import { BookingNotFound } from './BookingNotFound'
import { BookingPageHeader } from './BookingPageHeader'

const MS_PER_MINUTE = 60_000
const TIME_DIGITS = 2

const FAILED_TAG_CLASS =
  'inline-flex min-h-6 w-fit items-center rounded-[12px] border border-state-error-border bg-state-error-soft px-2.5 text-[11px] text-state-error-strong uppercase'

function formatHoldUntil() {
  const until = new Date(nowInTimeZone().getTime() + PAYMENT_HOLD_MINUTES * MS_PER_MINUTE)
  const pad = (value: number) => String(value).padStart(TIME_DIGITS, '0')
  return `${pad(until.getHours())}:${pad(until.getMinutes())}`
}

export function PaymentFailedPage() {
  const { mentor, selection } = useBookingContext()
  const [holdUntil] = useState(formatHoldUntil)
  const date = selection ? parseIsoDate(selection.date) : undefined

  if (!mentor || !selection || !date) return <BookingNotFound />

  const paymentPath = buildBookingPath(ROUTES.bookingPayment, mentor.id, selection)

  return (
    <div className="flex flex-col gap-6">
      <title>{PAYMENT_FAILED_TEXT.pageTitle}</title>
      <BookingPageHeader
        title={PAYMENT_FAILED_TEXT.title}
        subtitle={PAYMENT_FAILED_TEXT.subtitle}
      />
      <section
        aria-labelledby="payment-failed-title"
        className={cn(BOOKING_CARD_CLASS, 'flex flex-col gap-4 shadow-card-soft')}
      >
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-state-error-soft text-state-error">
          <CreditCard aria-hidden="true" className="size-6" />
        </span>
        <span className={FAILED_TAG_CLASS}>{PAYMENT_FAILED_TEXT.tag(mentor.pricePerSession)}</span>
        <h2
          id="payment-failed-title"
          className="text-[26px] leading-[1.2] font-bold tracking-[-0.02em] text-foreground"
        >
          {PAYMENT_FAILED_TEXT.heading}
        </h2>
        <p className="text-[13px] text-muted-foreground">{PAYMENT_FAILED_TEXT.reason}</p>
        <p className="text-lg font-bold text-foreground">
          {mentor.name} · {getSessionTopic(mentor)}
        </p>
        <p className="text-sm leading-[1.6] text-foreground">
          {formatLongDate(date)} · {selection.start}–{getSlotEnd(selection.start)}
          <br />
          {CONFIRMATION_TEXT.sessionMeta}
        </p>
        <p className="text-xs text-state-error-strong">{PAYMENT_FAILED_TEXT.hold(holdUntil)}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <AppLink to={paymentPath} className={STATE_PRIMARY_BUTTON_CLASS}>
            {PAYMENT_FAILED_TEXT.retry}
          </AppLink>
          <AppLink to={paymentPath} className={cn(STATE_OUTLINE_BUTTON_CLASS, 'text-sm')}>
            {PAYMENT_FAILED_TEXT.otherCard}
          </AppLink>
        </div>
      </section>
      <Alert
        variant="info"
        title={PAYMENT_FAILED_TEXT.blockedTitle}
        description={PAYMENT_FAILED_TEXT.blockedText}
      />
      <p className="text-xs text-link">{PAYMENT_FAILED_TEXT.reschedule}</p>
    </div>
  )
}
