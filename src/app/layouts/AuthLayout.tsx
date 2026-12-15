import { AccountHeader, PageBackdrop, SiteFooter } from '@/components'
import { MAIN_CONTENT_ID } from '@/constants'
import { ContentOutlet } from './ContentOutlet'

export function AuthLayout() {
  return (
    <div className="relative flex min-h-svh flex-col bg-background">
      <PageBackdrop />
      <AccountHeader />
      <main
        id={MAIN_CONTENT_ID}
        tabIndex={-1}
        className="outline-none relative z-10 flex flex-1 items-center justify-center px-4 py-8"
      >
        <ContentOutlet />
      </main>
      <SiteFooter />
    </div>
  )
}
