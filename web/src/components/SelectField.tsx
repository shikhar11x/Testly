type Props = {
  label: string
  value: string
  onChange: (value: string) => void
  options: [string, string][]
  placeholder?: string
  required?: boolean
  disabled?: boolean
}

export function SelectField({ label, value, onChange, options, placeholder, ...rest }: Props) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <select
        {...rest}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-xl border border-line bg-bg px-4 py-3 font-normal disabled:opacity-60"
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map(([key, text]) => (
          <option key={key} value={key}>{text}</option>
        ))}
      </select>
    </label>
  )
}