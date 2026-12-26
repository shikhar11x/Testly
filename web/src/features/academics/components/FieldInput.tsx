import { TextField } from '../../../components/TextField'
import { sources } from '../config/sources'
import type { useCatalog } from '../hooks/useCatalog'
import type { Field } from '../types'

type Props = {
  field: Field
  values: Record<string, string>
  catalog: ReturnType<typeof useCatalog>
  onChange: (value: string) => void
}

export function FieldInput({ field, values, catalog, onChange }: Props) {
  const value = values[field.name] ?? ''

  if (!field.source) {
    return (
      <TextField
        label={field.label}
        type={field.type ?? 'text'}
        min={field.type === 'number' ? 1 : undefined}
        max={field.type === 'number' ? 12 : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required
      />
    )
  }

  const source = field.source
  const rule = field.dependsOn
  const parent = rule && catalog.find(rule.source, values[rule.field] ?? '')
  const options = (catalog.data[source] ?? []).filter(
    (option) => !rule || (parent && rule.matches(option, parent)),
  )

  return (
    <label className="block text-sm font-semibold">
      {field.label}
      <select
        required
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-xl border border-line bg-bg px-4 py-3 font-normal"
      >
        <option value="">Select…</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {sources[source].label(option, catalog.lookup)}
          </option>
        ))}
      </select>
    </label>
  )
}