import { createElement, useEffect, useRef } from 'react'
import { dismissToast, STATE_ACTION_CLASS, showToast } from '@/components'
import { BOOKING_TEXT } from '../constants'

export function useSlotTakenToast(takenStart: string | undefined, onShowFree: () => void) {
  const showFreeRef = useRef(onShowFree)

  useEffect(() => {
    showFreeRef.current = onShowFree
  })

  useEffect(() => {
    if (!takenStart) return
    const id = showToast({
      variant: 'error',
      title: BOOKING_TEXT.slotTakenTitle(takenStart),
      description: BOOKING_TEXT.slotTakenText,
      action: createElement(
        'button',
        {
          type: 'button',
          onClick: () => {
            dismissToast(id)
            showFreeRef.current()
          },
          className: `${STATE_ACTION_CLASS} text-link`,
        },
        BOOKING_TEXT.slotTakenAction,
      ),
    })
    return () => dismissToast(id)
  }, [takenStart])
}
