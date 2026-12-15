import { Outlet } from 'react-router'
import { useOnlineStatus } from '@/hooks'
import { OfflinePage } from '../pages/OfflinePage'

export function ContentOutlet() {
  const isOnline = useOnlineStatus()
  return (
    <>
      <div className={isOnline ? 'contents' : 'hidden'}>
        <Outlet />
      </div>
      {!isOnline && <OfflinePage />}
    </>
  )
}
