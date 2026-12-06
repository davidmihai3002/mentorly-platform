import { cn } from 'cn'
import { useId } from 'react'
import { AppLink } from '@/components/navigation'
import { ROUNDED_BUTTON_CLASS, ROUNDED_PRIMARY_CLASS, ROUTES } from '@/constants'
import { CONTACT_FIELD_CLASS, CONTACT_LIMITS, CONTACT_ROLES, CONTACT_TEXT } from '../constants'
import { useContactForm } from '../hooks'
import { getFieldA11yProps } from '../utils'
import { ContactField } from './ContactField'

export function ContactForm() {
  const id = useId()
  const { form, submit, isSent } = useContactForm()
  const { errors } = form.formState

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="flex flex-col gap-5 rounded-[16px] border border-border bg-card p-5 shadow-card-soft sm:p-6"
    >
      <header className="flex flex-col gap-1">
        <h2 id={`${id}-title`} className="text-2xl font-bold text-foreground">
          {CONTACT_TEXT.formTitle}
        </h2>
        <p className="text-sm text-muted-foreground">{CONTACT_TEXT.formHint}</p>
      </header>
      <form noValidate onSubmit={(event) => void submit(event)} className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <ContactField
            fieldId={`${id}-fullName`}
            label={CONTACT_TEXT.nameLabel}
            error={errors.fullName?.message}
          >
            <input
              type="text"
              autoComplete="name"
              maxLength={CONTACT_LIMITS.nameMax}
              placeholder={CONTACT_TEXT.namePlaceholder}
              className={CONTACT_FIELD_CLASS}
              {...getFieldA11yProps(`${id}-fullName`, Boolean(errors.fullName))}
              {...form.register('fullName')}
            />
          </ContactField>
          <ContactField
            fieldId={`${id}-email`}
            label={CONTACT_TEXT.emailLabel}
            error={errors.email?.message}
          >
            <input
              type="email"
              autoComplete="email"
              placeholder={CONTACT_TEXT.emailPlaceholder}
              className={CONTACT_FIELD_CLASS}
              {...getFieldA11yProps(`${id}-email`, Boolean(errors.email))}
              {...form.register('email')}
            />
          </ContactField>
        </div>
        <ContactField
          fieldId={`${id}-role`}
          label={CONTACT_TEXT.roleLabel}
          error={errors.role?.message}
        >
          <select
            className={CONTACT_FIELD_CLASS}
            {...getFieldA11yProps(`${id}-role`, Boolean(errors.role))}
            {...form.register('role')}
          >
            <option value="" disabled>
              {CONTACT_TEXT.rolePlaceholder}
            </option>
            {CONTACT_ROLES.map((role) => (
              <option key={role.value} value={role.value}>
                {role.label}
              </option>
            ))}
          </select>
        </ContactField>
        <ContactField
          fieldId={`${id}-subject`}
          label={CONTACT_TEXT.subjectLabel}
          error={errors.subject?.message}
        >
          <input
            type="text"
            maxLength={CONTACT_LIMITS.subjectMax}
            placeholder={CONTACT_TEXT.subjectPlaceholder}
            className={CONTACT_FIELD_CLASS}
            {...getFieldA11yProps(`${id}-subject`, Boolean(errors.subject))}
            {...form.register('subject')}
          />
        </ContactField>
        <ContactField
          fieldId={`${id}-message`}
          label={CONTACT_TEXT.messageLabel}
          error={errors.message?.message}
        >
          <textarea
            rows={4}
            maxLength={CONTACT_LIMITS.messageMax}
            placeholder={CONTACT_TEXT.messagePlaceholder}
            className={cn(CONTACT_FIELD_CLASS, 'min-h-[88px] resize-y py-2.5')}
            {...getFieldA11yProps(`${id}-message`, Boolean(errors.message))}
            {...form.register('message')}
          />
        </ContactField>
        <div className="flex flex-col gap-1.5">
          <label className="flex items-start gap-3 text-[13px] leading-[1.5] text-muted-foreground">
            <input
              type="checkbox"
              className="mt-0.5 size-4 shrink-0 rounded-[4px] accent-primary focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
              {...getFieldA11yProps(`${id}-consent`, Boolean(errors.consent))}
              {...form.register('consent')}
            />
            <span>
              {CONTACT_TEXT.consentPrefix}{' '}
              <AppLink
                to={ROUTES.privacy}
                className="rounded-sm text-link underline underline-offset-2 hover:text-primary"
              >
                {CONTACT_TEXT.consentLink}
              </AppLink>
              .
            </span>
          </label>
          {errors.consent && (
            <p id={`${id}-consent-error`} className="text-xs font-medium text-destructive">
              {errors.consent.message}
            </p>
          )}
        </div>
        <button
          type="submit"
          className={cn(
            ROUNDED_BUTTON_CLASS,
            ROUNDED_PRIMARY_CLASS,
            'mt-1 min-h-11 w-full text-base',
          )}
        >
          {CONTACT_TEXT.submit}
        </button>
        <p className="text-center text-xs text-muted-foreground">{CONTACT_TEXT.submitNote}</p>
        <p
          role="status"
          className={cn(
            'text-center text-sm font-medium text-success-foreground',
            !isSent && 'sr-only',
          )}
        >
          {isSent ? CONTACT_TEXT.sent : ''}
        </p>
      </form>
    </section>
  )
}
