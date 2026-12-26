import { Outlet } from 'react-router'

import { BrandMark } from '../components/BrandMark'
import { ThemeToggle } from '../components/ThemeToggle'

export function AuthLayout() {
  return (
    <main className="grid min-h-screen place-items-center p-4">
      <div className="fixed top-4 right-4">
        <ThemeToggle />
      </div>
      <section className="rise w-full max-w-sm rounded-3xl border border-line bg-card p-8 text-center shadow-2xl shadow-primary/10">
        <div className="float mb-6 flex justify-center">
          <BrandMark large />
        </div>
        <Outlet />
      </section>
    </main>
  )
}