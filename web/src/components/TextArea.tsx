type Props = {
  label: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  rows?: number
}

export function TextArea({ label, value, onChange, required, rows = 3 }: Props) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <textarea
        value={value}
        rows={rows}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-xl border border-line bg-bg px-4 py-3 font-normal outline-primary"
      />
    </label>
  )
}