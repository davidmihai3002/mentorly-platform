import type { ComponentProps } from 'react'
import { PageState } from './PageState'

type StatePageProps = Omit<ComponentProps<typeof PageState>, 'headingLevel' | 'className'>

export function StatePage(props: StatePageProps) {
  return (
    <div className="flex w-full flex-1 items-center justify-center px-4 py-12">
      <PageState {...props} headingLevel={1} className="w-full max-w-[470px] py-10" />
    </div>
  )
}
