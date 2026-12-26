import { Navigate, Outlet } from 'react-router'

import type { Role } from '../../../types/user'
import { useSession } from '../hooks/useSession'

export function RequireAuth({ roles }: { roles?: Role[] }) {
  const { data: user, isPending, isError, refetch } = useSession()

  if (isPending) return <p role="status">Loading…</p>
  if (isError) {
    return (
      <button type="button" onClick={() => refetch()}>
        Could not reach the server. Retry
      </button>
    )
  }
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />
  return <Outlet />
}