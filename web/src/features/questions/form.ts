import type { Option, Question, QuestionType, TestCase } from './types'

export type Draft = {
  subject: string
  topic: string
  category: string
  type: QuestionType
  difficulty: string
  text: string
  marks: string
  negative_marks: string
  explanation: string
  options: Option[]
  test_cases: TestCase[]
  correct: string
  accepted: string
  case_sensitive: boolean
  rubric: string
  language: string
  input_format: string
  output_format: string
  constraints: string
}

export const blankOption = (): Option => ({ text: '', is_correct: false })
export const blankCase = (): TestCase => ({
  input_data: '', expected_output: '', is_hidden: false, weight: 1,
})

export function toDraft(q?: Question): Draft {
  const key = q?.answer_key ?? {}
  const text = (name: string, fallback = '') => String(key[name] ?? fallback)
  return {
    subject: q?.subject ?? '',
    topic: q?.topic ?? '',
    category: q?.category ?? '',
    type: q?.type ?? 'MCQ',
    difficulty: q?.difficulty ?? 'MEDIUM',
    text: q?.text ?? '',
    marks: q?.marks ?? '1',
    negative_marks: q?.negative_marks ?? '0',
    explanation: q?.explanation ?? '',
    options: q?.options.length ? q.options : [blankOption(), blankOption()],
    test_cases: q?.test_cases.length ? q.test_cases : [blankCase()],
    correct: text('correct', 'true'),
    accepted: ((key.accepted as string[] | undefined) ?? []).join('\n'),
    case_sensitive: Boolean(key.case_sensitive),
    rubric: text('rubric'),
    language: text('language', 'python'),
    input_format: text('input_format'),
    output_format: text('output_format'),
    constraints: text('constraints'),
  }
}

export function toPayload(d: Draft) {
  const choice = d.type === 'MCQ' || d.type === 'MSQ'
  const coding = d.type === 'CODING'
  let answer_key: Record<string, unknown> = {}
  if (d.type === 'TRUE_FALSE') answer_key = { correct: d.correct === 'true' }
  if (d.type === 'FILL_BLANK') {
    const accepted = d.accepted.split('\n').map((a) => a.trim()).filter(Boolean)
    answer_key = { accepted, case_sensitive: d.case_sensitive }
  }
  if (d.type === 'SHORT' || d.type === 'LONG') answer_key = { rubric: d.rubric }
  if (coding) {
    const { language, input_format, output_format, constraints } = d
    answer_key = { language, input_format, output_format, constraints }
  }
  return {
    subject: d.subject,
    topic: d.topic || null,
    category: d.category || null,
    type: d.type,
    difficulty: d.difficulty,
    text: d.text,
    marks: d.marks,
    negative_marks: d.negative_marks,
    explanation: d.explanation,
    answer_key,
    options: choice ? d.options.filter((o) => o.text.trim()) : [],
    test_cases: coding ? d.test_cases : [],
  }
}