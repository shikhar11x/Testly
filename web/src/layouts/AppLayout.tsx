import { NavLink, Outlet } from 'react-router'

import { BrandMark } from '../components/BrandMark'
import { ThemeToggle } from '../components/ThemeToggle'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-xl px-3 py-2 text-sm font-semibold ${
    isActive ? 'bg-primary text-white' : 'text-muted'
  }`

export function AppLayout() {
  return (
    <>
      <header className="border-b border-line bg-card">
        <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 p-4">
          <span className="mr-auto flex items-center gap-3 text-xl font-bold">
            <BrandMark /> Testly
          </span>
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/status" className={linkClass}>Status</NavLink>
          <ThemeToggle />
        </nav>
      </header>
      <main className="mx-auto max-w-5xl p-4 py-8">
        <Outlet />
      </main>
    </>
  )
}