import type { ReactNode } from 'react'
import { AccountHeader, PageBackdrop, SiteFooter } from '@/components'
import { MAIN_CONTENT_ID } from '@/constants'

type PublicShellProps = {
  children: ReactNode
}

export function PublicShell({ children }: PublicShellProps) {
  return (
    <div className="relative flex min-h-svh flex-col bg-background">
      <PageBackdrop />
      <AccountHeader />
      <main
        id={MAIN_CONTENT_ID}
        tabIndex={-1}
        className="relative z-10 flex flex-1 flex-col outline-none [view-transition-name:page-content]"
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
