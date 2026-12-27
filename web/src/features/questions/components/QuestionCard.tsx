import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router'

import { TiltCard } from '../../../components/TiltCard'
import { api } from '../../../services/api'
import { label, type Question } from '../types'

export function QuestionCard({ question, canWrite }: { question: Question; canWrite: boolean }) {
  const client = useQueryClient()
  const archive = useMutation({
    mutationFn: () => api.delete(`questions/${question.id}/`),
    onSuccess: () => client.invalidateQueries({ queryKey: ['questions'] }),
  })

  return (
    <TiltCard className="rise rounded-2xl border border-line bg-card p-5 shadow-lg shadow-primary/10">
      <div className="flex flex-wrap gap-2 text-xs font-bold text-primary">
        <span>{label(question.type)}</span>
        <span>{question.difficulty}</span>
        <span>{question.marks} marks</span>
        <span>v{question.version}</span>
      </div>
      <p className="mt-2 whitespace-pre-wrap font-semibold">{question.text}</p>
      {canWrite && !question.is_archived && (
        <div className="mt-3 flex gap-4 text-sm font-semibold">
          <Link to={`/questions/${question.id}`} className="text-primary">Edit</Link>
          <button type="button" className="text-red-500" onClick={() => window.confirm('Archive this question?') && archive.mutate()}>
            Archive
          </button>
        </div>
      )}
      {archive.isError && <p role="alert" className="text-sm text-red-500">Archive failed.</p>}
    </TiltCard>
  )
}