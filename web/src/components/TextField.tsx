import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string }

export function TextField({ label, ...input }: Props) {
  return (
    <label className="block text-left text-sm font-semibold">
      {label}
      <input
        {...input}
        className="mt-1 w-full rounded-xl border border-line bg-bg px-4 py-3 font-normal outline-primary"
      />
    </label>
  )
}