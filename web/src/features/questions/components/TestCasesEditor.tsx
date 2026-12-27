import { TextArea } from '../../../components/TextArea'
import { TextField } from '../../../components/TextField'
import { blankCase } from '../form'
import type { TestCase } from '../types'

type Props = { cases: TestCase[]; onChange: (cases: TestCase[]) => void }

export function TestCasesEditor({ cases, onChange }: Props) {
  const update = (index: number, patch: Partial<TestCase>) =>
    onChange(cases.map((c, i) => (i === index ? { ...c, ...patch } : c)))

  return (
    <div className="space-y-3">
      <h3 className="font-bold">Test cases</h3>
      {cases.map((item, index) => (
        <div key={index} className="space-y-2 rounded-2xl border border-line p-4">
          <TextArea label="Input" value={item.input_data} onChange={(v) => update(index, { input_data: v })} />
          <TextArea label="Expected output" value={item.expected_output} onChange={(v) => update(index, { expected_output: v })} required />
          <TextField label="Weight" type="number" min={1} max={100} value={item.weight} onChange={(e) => update(index, { weight: Number(e.target.value) })} />
          <label className="flex gap-2 text-sm">
            <input type="checkbox" checked={item.is_hidden} onChange={(e) => update(index, { is_hidden: e.target.checked })} />
            Hidden from students
          </label>
          {cases.length > 1 && (
            <button type="button" onClick={() => onChange(cases.filter((_, i) => i !== index))} className="text-red-500">
              Remove case
            </button>
          )}
        </div>
      ))}
      <button type="button" onClick={() => onChange([...cases, blankCase()])} className="font-semibold text-primary">
        + Add test case
      </button>
    </div>
  )
}