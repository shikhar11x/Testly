import { Navigate, Outlet } from 'react-router'

import { useSession } from '../hooks/useSession'

export function GuestOnly() {
  const { data: user } = useSession()
  return user ? <Navigate to="/dashboard" replace /> : <Outlet />
}