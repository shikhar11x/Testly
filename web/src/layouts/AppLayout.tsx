import { useMutation, useQueryClient } from '@tanstack/react-query'
import { NavLink, Outlet } from 'react-router'

import { BrandMark } from '../components/BrandMark'
import { ThemeToggle } from '../components/ThemeToggle'
import { logout } from '../features/auth/api/auth'
import { useSession } from '../features/auth/hooks/useSession'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-xl px-3 py-2 text-sm font-semibold ${
    isActive ? 'bg-primary text-white' : 'text-muted'
  }`

export function AppLayout() {
  const { data: user } = useSession()
  const client = useQueryClient()
  const signOut = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      client.setQueryData(['session'], null)
      client.removeQueries({ predicate: (query) => query.queryKey[0] !== 'session' })
    },
  })

  return (
    <>
      <header className="border-b border-line bg-card">
        <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 p-4">
          <span className="mr-auto flex items-center gap-3 text-xl font-bold">
            <BrandMark /> Testly
          </span>
          <NavLink to={user ? '/dashboard' : '/'} end className={linkClass}>
            {user ? 'Dashboard' : 'Home'}
          </NavLink>
          {user?.role === 'ADMIN' && <NavLink to="/users" className={linkClass}>Users</NavLink>}
          {(user?.role === 'ADMIN' || user?.role === 'DEAN') && (
            <NavLink to="/manage/courses" className={linkClass}>Manage</NavLink>
          )}
          {user && user.role !== 'STUDENT' && (
            <NavLink to="/questions" className={linkClass}>Questions</NavLink>
          )}
          <NavLink to="/status" className={linkClass}>Status</NavLink>
          {user ? (
            <>
              <NavLink to="/profile" className={linkClass}>Profile</NavLink>
              <button type="button" onClick={() => signOut.mutate()} className="px-3 py-2 text-sm font-semibold">
                Sign out
              </button>
            </>
          ) : (
            <NavLink to="/login" className={linkClass}>Sign in</NavLink>
          )}
          <ThemeToggle />
        </nav>
      </header>
      <main className="mx-auto max-w-5xl p-4 py-8">
        <Outlet />
      </main>
    </>
  )
}