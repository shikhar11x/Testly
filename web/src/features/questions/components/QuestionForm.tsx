import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'

import { Button } from '../../../components/Button'
import { FormMessage } from '../../../components/FormMessage'
import { SelectField } from '../../../components/SelectField'
import { TextArea } from '../../../components/TextArea'
import { TextField } from '../../../components/TextField'
import { apiError } from '../../../services/apiError'
import { saveQuestion, useNamed } from '../api/questions'
import { blankOption, toDraft, toPayload, type Draft } from '../form'
import { DIFFICULTIES, label, QUESTION_TYPES, type Named, type Question, type QuestionType } from '../types'
import { AnswerFields } from './AnswerFields'

const pairs = (rows: Named[] = []): [string, string][] => rows.map((r) => [r.id, r.name])
const plain = (values: readonly string[]): [string, string][] => values.map((v) => [v, label(v)])

export function QuestionForm({ question, subjects }: { question?: Question; subjects: Named[] }) {
  const [draft, setDraft] = useState<Draft>(() => toDraft(question))
  const set = (patch: Partial<Draft>) => setDraft((old) => ({ ...old, ...patch }))
  const topics = useNamed('topics', { subject: draft.subject }, !!draft.subject)
  const categories = useNamed('question-categories')
  const navigate = useNavigate()
  const client = useQueryClient()
  const save = useMutation({
    mutationFn: () => saveQuestion(toPayload(draft), question?.id),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['questions'] })
      navigate('/questions')
    },
  })

  const submit = (event: FormEvent) => {
    event.preventDefault()
    save.mutate()
  }
  const changeType = (type: string) =>
    set({ type: type as QuestionType, options: [blankOption(), blankOption()] })

  return (
    <form onSubmit={submit} className="rise mx-auto max-w-2xl space-y-4 rounded-3xl border border-line bg-card p-6 shadow-2xl shadow-primary/10">
      <h1 className="text-2xl font-bold">
        {question ? `Edit question (version ${question.version})` : 'New question'}
      </h1>
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField label="Subject" value={draft.subject} onChange={(subject) => set({ subject, topic: '', category: '' })} options={pairs(subjects)} placeholder="Select…" required disabled={!!question} />
        <SelectField label="Type" value={draft.type} onChange={changeType} options={plain(QUESTION_TYPES)} disabled={!!question} />
        <SelectField label="Topic" value={draft.topic} onChange={(topic) => set({ topic })} options={pairs(topics.data)} placeholder="None" />
        <SelectField label="Category" value={draft.category} onChange={(category) => set({ category })} options={pairs(categories.data?.filter((c) => c.subject === draft.subject))} placeholder="None" />
        <SelectField label="Difficulty" value={draft.difficulty} onChange={(difficulty) => set({ difficulty })} options={plain(DIFFICULTIES)} />
        <TextField label="Marks" type="number" min={0.25} step={0.25} value={draft.marks} onChange={(e) => set({ marks: e.target.value })} required />
        <TextField label="Negative marks" type="number" min={0} step={0.25} value={draft.negative_marks} onChange={(e) => set({ negative_marks: e.target.value })} required />
      </div>
      <TextArea label="Question" value={draft.text} onChange={(text) => set({ text })} rows={4} required />
      <AnswerFields draft={draft} set={set} />
      <TextArea label="Explanation" value={draft.explanation} onChange={(explanation) => set({ explanation })} />
      <FormMessage error={save.error ? apiError(save.error) : undefined} />
      <Button type="submit" disabled={save.isPending}>Save question</Button>
    </form>
  )
}