import { ContentOutlet } from './ContentOutlet'
import { PublicShell } from './PublicShell'

export function PublicLayout() {
  return (
    <PublicShell>
      <ContentOutlet />
    </PublicShell>
  )
}
