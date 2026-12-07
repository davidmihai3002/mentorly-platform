type FieldA11yProps = {
  id: string
  'aria-invalid': true | undefined
  'aria-describedby': string | undefined
}

export function getFieldA11yProps(fieldId: string, hasError: boolean): FieldA11yProps {
  return {
    id: fieldId,
    'aria-invalid': hasError || undefined,
    'aria-describedby': hasError ? `${fieldId}-error` : undefined,
  }
}
