import { SelectField } from '../../../components/SelectField'
import { TextArea } from '../../../components/TextArea'
import type { Draft } from '../form'
import { OptionsEditor } from './OptionsEditor'
import { TestCasesEditor } from './TestCasesEditor'

const languages: [string, string][] = [
  ['python', 'Python'], ['java', 'Java'], ['cpp', 'C++'], ['c', 'C'], ['javascript', 'JavaScript'],
]

type Props = { draft: Draft; set: (patch: Partial<Draft>) => void }

export function AnswerFields({ draft, set }: Props) {
  if (draft.type === 'MCQ' || draft.type === 'MSQ') {
    return <OptionsEditor single={draft.type === 'MCQ'} options={draft.options} onChange={(options) => set({ options })} />
  }
  if (draft.type === 'TRUE_FALSE') {
    return (
      <SelectField label="Correct answer" value={draft.correct} onChange={(correct) => set({ correct })} options={[['true', 'True'], ['false', 'False']]} />
    )
  }
  if (draft.type === 'FILL_BLANK') {
    return (
      <>
        <TextArea label="Accepted answers (one per line)" value={draft.accepted} onChange={(accepted) => set({ accepted })} required />
        <label className="flex gap-2 text-sm">
          <input type="checkbox" checked={draft.case_sensitive} onChange={(e) => set({ case_sensitive: e.target.checked })} />
          Case sensitive
        </label>
      </>
    )
  }
  if (draft.type === 'SHORT' || draft.type === 'LONG') {
    return <TextArea label="Evaluation criteria" value={draft.rubric} onChange={(rubric) => set({ rubric })} rows={4} required />
  }
  return (
    <>
      <SelectField label="Language" value={draft.language} onChange={(language) => set({ language })} options={languages} />
      <TextArea label="Input format" value={draft.input_format} onChange={(input_format) => set({ input_format })} />
      <TextArea label="Output format" value={draft.output_format} onChange={(output_format) => set({ output_format })} />
      <TextArea label="Constraints" value={draft.constraints} onChange={(constraints) => set({ constraints })} />
      <TestCasesEditor cases={draft.test_cases} onChange={(test_cases) => set({ test_cases })} />
    </>
  )
}