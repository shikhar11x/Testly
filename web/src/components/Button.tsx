import type { ButtonHTMLAttributes } from 'react'

export function Button(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className="w-full rounded-xl bg-linear-to-br from-primary to-deep px-5 py-3 font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 disabled:opacity-60"
    />
  )
}