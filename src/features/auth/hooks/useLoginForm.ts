import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router'
import { type AuthResponse, login } from '@/api'
import { useSession } from '@/session'
import { getAccountHome } from '@/utils'
import { LOGIN_ERROR_TYPES } from '../constants'
import { loginSchema } from '../schemas'
import type { LoginFormInput, LoginFormOutput } from '../types'
import { getLoginError, getRedirectPath, isInvalidCredentials } from '../utils'

export function useLoginForm() {
  const navigate = useNavigate()
  const location = useLocation()
  const { signIn } = useSession()
  const form = useForm<LoginFormInput, unknown, LoginFormOutput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onTouched',
  })

  useEffect(
    () =>
      form.subscribe({
        formState: { values: true },
        callback: () => {
          if (form.formState.errors.root) form.clearErrors('root')
        },
      }),
    [form],
  )

  const submit = form.handleSubmit(async (values) => {
    let auth: AuthResponse
    try {
      auth = await login(values)
    } catch (error) {
      form.setError('root', {
        type: isInvalidCredentials(error)
          ? LOGIN_ERROR_TYPES.credentials
          : LOGIN_ERROR_TYPES.server,
        message: getLoginError(error),
      })
      form.setFocus('password')
      return
    }
    signIn(auth)
    const target = getRedirectPath(location.state) ?? getAccountHome(auth.user.role)
    await navigate(target, { replace: true, viewTransition: true })
  })

  return { form, submit }
}
