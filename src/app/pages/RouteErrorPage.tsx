import { isRouteErrorResponse, useRouteError } from 'react-router'
import { PublicShell } from '../layouts/PublicShell'
import { NotFoundPage } from './NotFoundPage'
import { ServerErrorPage } from './ServerErrorPage'

const NOT_FOUND_STATUS = 404

export function RouteErrorPage() {
  const error = useRouteError()
  const isNotFound = isRouteErrorResponse(error) && error.status === NOT_FOUND_STATUS

  return <PublicShell>{isNotFound ? <NotFoundPage /> : <ServerErrorPage />}</PublicShell>
}
