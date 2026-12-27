import { blankOption } from '../form'
import type { Option } from '../types'

type Props = { single: boolean; options: Option[]; onChange: (options: Option[]) => void }

export function OptionsEditor({ single, options, onChange }: Props) {
  const update = (index: number, patch: Partial<Option>) =>
    onChange(options.map((o, i) => (i === index ? { ...o, ...patch } : o)))

  const mark = (index: number, checked: boolean) =>
    onChange(
      options.map((o, i) => ({
        ...o,
        is_correct: i === index ? checked : single ? false : o.is_correct,
      })),
    )

  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold">Options (tick the correct answer)</legend>
      {options.map((option, index) => (
        <div key={index} className="flex items-center gap-3">
          <input
            type={single ? 'radio' : 'checkbox'}
            aria-label={`Option ${index + 1} is correct`}
            checked={option.is_correct}
            onChange={(event) => mark(index, event.target.checked)}
          />
          <input
            aria-label={`Option ${index + 1}`}
            value={option.text}
            onChange={(event) => update(index, { text: event.target.value })}
            className="w-full rounded-xl border border-line bg-bg px-4 py-2"
          />
          {options.length > 2 && (
            <button type="button" onClick={() => onChange(options.filter((_, i) => i !== index))} className="text-red-500">
              Remove
            </button>
          )}
        </div>
      ))}
      {options.length < 8 && (
        <button type="button" onClick={() => onChange([...options, blankOption()])} className="font-semibold text-primary">
          + Add option
        </button>
      )}
    </fieldset>
  )
}