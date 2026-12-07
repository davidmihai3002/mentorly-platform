import type { ReactNode } from 'react'

type ContactFieldProps = {
  fieldId: string
  label: string
  error?: string
  children: ReactNode
}

export function ContactField({ fieldId, label, error, children }: ContactFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={fieldId} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${fieldId}-error`} className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
