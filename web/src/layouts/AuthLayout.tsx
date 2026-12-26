import { Outlet } from 'react-router'

import { BrandMark } from '../components/BrandMark'

export function AuthLayout() {
  return (
    <main className="grid min-h-screen place-items-center p-4">
      <section className="rise w-full max-w-sm rounded-3xl border border-line bg-card p-8 text-center shadow-xl">
        <div className="mb-4 flex justify-center">
          <BrandMark large />
        </div>
        <Outlet />
      </section>
    </main>
  )
}