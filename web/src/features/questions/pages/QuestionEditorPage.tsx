import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'

import { api } from '../../../services/api'
import { useNamed } from '../api/questions'
import { QuestionForm } from '../components/QuestionForm'
import type { Question } from '../types'

export function QuestionEditorPage() {
  const { id } = useParams()
  const subjects = useNamed('subjects')
  const question = useQuery({
    queryKey: ['questions', 'detail', id],
    queryFn: async () => (await api.get<Question>(`questions/${id}/`)).data,
    enabled: !!id,
    gcTime: 0,
  })

  if (subjects.isError || question.isError) return <p role="alert">Could not load the editor.</p>
  if (subjects.isPending || (id && !question.data)) return <p role="status">Loading…</p>

  return <QuestionForm key={id ?? 'new'} question={question.data} subjects={subjects.data} />
}