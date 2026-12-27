import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router'

import { SelectField } from '../../../components/SelectField'
import { TextField } from '../../../components/TextField'
import { api } from '../../../services/api'
import { useSession } from '../../auth/hooks/useSession'
import { useNamed } from '../api/questions'
import { CategoryPanel } from '../components/CategoryPanel'
import { ImportPanel } from '../components/ImportPanel'
import { QuestionCard } from '../components/QuestionCard'
import { DIFFICULTIES, label, QUESTION_TYPES, type Question } from '../types'

type Page = { results: Question[]; count: number; next: string | null }

export function QuestionsPage() {
  const { data: user } = useSession()
  const canWrite = user?.role === 'TEACHER'
  const subjects = useNamed('subjects')
  const [filters, setFilters] = useState({ search: '', subject: '', type: '', difficulty: '', archived: false })
  const [page, setPage] = useState(1)
  const set = (patch: Partial<typeof filters>) => {
    setFilters((old) => ({ ...old, ...patch }))
    setPage(1)
  }
  const questions = useQuery({
    queryKey: ['questions', filters, page],
    queryFn: async () => (await api.get<Page>('questions/', { params: { ...filters, page } })).data,
    placeholderData: keepPreviousData,
  })
  const subjectList = subjects.data ?? []

  return (
    <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Question bank</h1>
          {canWrite && (
            <Link to="/questions/new" className="rounded-xl bg-primary px-4 py-2 font-semibold text-white shadow-lg shadow-primary/30">
              New question
            </Link>
          )}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Search" value={filters.search} onChange={(e) => set({ search: e.target.value })} />
          <SelectField label="Subject" value={filters.subject} onChange={(subject) => set({ subject })} options={subjectList.map((s) => [s.id, s.name])} placeholder="All" />
          <SelectField label="Type" value={filters.type} onChange={(type) => set({ type })} options={QUESTION_TYPES.map((t) => [t, label(t)])} placeholder="All" />
          <SelectField label="Difficulty" value={filters.difficulty} onChange={(difficulty) => set({ difficulty })} options={DIFFICULTIES.map((d) => [d, d])} placeholder="All" />
        </div>
        <label className="flex gap-2 text-sm">
          <input type="checkbox" checked={filters.archived} onChange={(e) => set({ archived: e.target.checked })} />
          Show archived
        </label>
        {questions.isPending && <p role="status">Loading…</p>}
        {questions.isError && <p role="alert">Could not load questions.</p>}
        {questions.data?.count === 0 && <p className="text-muted">No questions found.</p>}
        {questions.data?.results.map((q) => <QuestionCard key={q.id} question={q} canWrite={canWrite} />)}
        <div className="flex gap-4 font-semibold text-primary">
          {page > 1 && <button type="button" onClick={() => setPage(page - 1)}>Previous</button>}
          {questions.data?.next && <button type="button" onClick={() => setPage(page + 1)}>Next</button>}
        </div>
      </section>
      {canWrite && (
        <aside className="space-y-4">
          <ImportPanel subjects={subjectList} />
          <CategoryPanel subjects={subjectList} />
        </aside>
      )}
    </div>
  )
}