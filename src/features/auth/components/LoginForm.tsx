import { useId } from 'react'
import { Alert, AppLink, Spinner, STATE_ACTION_CLASS } from '@/components'
import { Button } from '@/components/ui'
import { cn } from 'cn'
import { ROUTES } from '@/constants'
import {
  AUTH_DENSITY_STYLES,
  AUTH_SUBMIT_BASE_CLASS,
  LOGIN_ERROR_TYPES,
  LOGIN_TEXT,
} from '../constants'
import { useLoginForm } from '../hooks'
import { AuthCardFooter } from './AuthCardFooter'
import { AuthDivider } from './AuthDivider'
import { AuthFieldError } from './AuthFieldError'
import { AuthPasswordField } from './AuthPasswordField'
import { AuthTextField } from './AuthTextField'
import { GoogleAuthSection } from './GoogleAuthSection'

export function LoginForm() {
  const { form, submit } = useLoginForm()
  const { errors, isSubmitting } = form.formState
  const formErrorId = useId()
  const styles = AUTH_DENSITY_STYLES.compact
  const hasWrongCredentials = errors.root?.type === LOGIN_ERROR_TYPES.credentials

  return (
    <div className={styles.stack}>
      {hasWrongCredentials && (
        <Alert
          variant="error"
          title={LOGIN_TEXT.credentialsTitle}
          description={LOGIN_TEXT.credentialsText}
          action={
            <AppLink
              to={ROUTES.forgotPassword}
              className={cn(STATE_ACTION_CLASS, 'text-state-error-strong')}
            >
              {LOGIN_TEXT.credentialsAction}
            </AppLink>
          }
        />
      )}
      <GoogleAuthSection defaultRole="MENTEE" />
      <AuthDivider density="compact" />

      <form onSubmit={(event) => void submit(event)} noValidate className={styles.stack}>
        <AuthTextField
          density="compact"
          label={LOGIN_TEXT.emailLabel}
          type="email"
          placeholder={LOGIN_TEXT.emailPlaceholder}
          autoComplete="username"
          error={errors.email?.message}
          registration={form.register('email')}
        />

        <AuthPasswordField
          density="compact"
          error={errors.password?.message}
          registration={form.register('password')}
          forgotPasswordHref={ROUTES.forgotPassword}
        />

        <AuthFieldError
          id={formErrorId}
          message={hasWrongCredentials ? undefined : errors.root?.message}
        />

        <Button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting || undefined}
          className={cn(AUTH_SUBMIT_BASE_CLASS, styles.submit)}
        >
          {isSubmitting ? (
            <>
              <Spinner size="sm" />
              {LOGIN_TEXT.submitting}
            </>
          ) : (
            LOGIN_TEXT.submit
          )}
        </Button>
      </form>

      <AuthCardFooter />
    </div>
  )
}
