import type { ReactNode } from 'react'
import { MAX_TOASTS } from '@/constants'
import type { StateVariant } from './feedback.styles'

export type ToastInput = {
  variant: StateVariant
  title: string
  description?: string
  action?: ReactNode
}

export type ToastEntry = ToastInput & { id: number }

let toasts: readonly ToastEntry[] = []
let nextId = 1
const listeners = new Set<() => void>()

function emit(next: readonly ToastEntry[]) {
  toasts = next
  listeners.forEach((listener) => listener())
}

export function showToast(toast: ToastInput): number {
  const id = nextId++
  emit([...toasts, { ...toast, id }].slice(-MAX_TOASTS))
  return id
}

export function dismissToast(id: number) {
  emit(toasts.filter((toast) => toast.id !== id))
}

export function subscribeToasts(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getToasts() {
  return toasts
}
