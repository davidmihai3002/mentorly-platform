import { Compass } from 'lucide-react'
import {
  AppLink,
  STATE_OUTLINE_BUTTON_CLASS,
  STATE_PRIMARY_BUTTON_CLASS,
  StatePage,
} from '@/components'
import { NOT_FOUND_TEXT, ROUTES } from '@/constants'

export function NotFoundPage() {
  return (
    <>
      <title>{NOT_FOUND_TEXT.pageTitle}</title>
      <StatePage
        icon={Compass}
        title={NOT_FOUND_TEXT.title}
        description={NOT_FOUND_TEXT.subtitle}
        actions={
          <>
            <AppLink to={ROUTES.home} className={STATE_PRIMARY_BUTTON_CLASS}>
              {NOT_FOUND_TEXT.backHome}
            </AppLink>
            <AppLink to={ROUTES.mentors} className={STATE_OUTLINE_BUTTON_CLASS}>
              {NOT_FOUND_TEXT.findMentor}
            </AppLink>
          </>
        }
      />
    </>
  )
}
