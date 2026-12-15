import { CircleAlert } from 'lucide-react'
import { useState } from 'react'
import { STATE_OUTLINE_BUTTON_CLASS, STATE_PRIMARY_BUTTON_CLASS, StatePage } from '@/components'
import { ROUTES, SERVER_ERROR_TEXT } from '@/constants'

const SUPPORT_CODE_LENGTH = 4
const SUPPORT_CODE_RADIX = 36

function createSupportCode() {
  return `${SERVER_ERROR_TEXT.supportCodePrefix}${Date.now().toString(SUPPORT_CODE_RADIX).slice(-SUPPORT_CODE_LENGTH).toUpperCase()}`
}

export function ServerErrorPage() {
  const [supportCode] = useState(createSupportCode)

  return (
    <>
      <title>{SERVER_ERROR_TEXT.pageTitle}</title>
      <StatePage
        icon={CircleAlert}
        variant="error"
        title={SERVER_ERROR_TEXT.title}
        description={`${SERVER_ERROR_TEXT.subtitle} ${SERVER_ERROR_TEXT.supportCode} ${supportCode}`}
        actions={
          <>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className={STATE_PRIMARY_BUTTON_CLASS}
            >
              {SERVER_ERROR_TEXT.reload}
            </button>
            <a href={ROUTES.home} className={STATE_OUTLINE_BUTTON_CLASS}>
              {SERVER_ERROR_TEXT.backHome}
            </a>
          </>
        }
      />
    </>
  )
}
