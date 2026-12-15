import { X } from 'lucide-react'
import { FEEDBACK_TEXT } from '@/constants'
import { CLOSE_BUTTON_CLASS } from './feedback.styles'

type CloseButtonProps = {
  onClick: () => void
  label?: string
}

export function CloseButton({ onClick, label = FEEDBACK_TEXT.close }: CloseButtonProps) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={CLOSE_BUTTON_CLASS}>
      <X aria-hidden="true" className="size-4" />
    </button>
  )
}
