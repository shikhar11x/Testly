export const QUESTION_TYPES = [
  'MCQ', 'MSQ', 'TRUE_FALSE', 'FILL_BLANK', 'SHORT', 'LONG', 'CODING',
] as const
export const DIFFICULTIES = ['EASY', 'MEDIUM', 'HARD'] as const

export type QuestionType = (typeof QUESTION_TYPES)[number]
export type Option = { text: string; is_correct: boolean }
export type TestCase = {
  input_data: string
  expected_output: string
  is_hidden: boolean
  weight: number
}

export type Question = {
  id: string
  subject: string
  topic: string | null
  category: string | null
  type: QuestionType
  difficulty: string
  version: number
  is_archived: boolean
  text: string
  marks: string
  negative_marks: string
  explanation: string
  answer_key: Record<string, unknown>
  options: Option[]
  test_cases: TestCase[]
}

export type Named = { id: string; name: string; code?: string; subject?: string }

export const label = (value: string) => value.replace('_', ' ')