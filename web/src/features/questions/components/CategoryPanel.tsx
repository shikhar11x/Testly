import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'

import { FormMessage } from '../../../components/FormMessage'
import { SelectField } from '../../../components/SelectField'
import { TextField } from '../../../components/TextField'
import { api } from '../../../services/api'
import { apiError } from '../../../services/apiError'
import { useNamed } from '../api/questions'
import type { Named } from '../types'

export function CategoryPanel({ subjects }: { subjects: Named[] }) {
  const [subject, setSubject] = useState('')
  const [name, setName] = useState('')
  const categories = useNamed('question-categories')
  const client = useQueryClient()
  const refresh = () => client.invalidateQueries({ queryKey: ['qb', 'question-categories'] })
  const add = useMutation({
    mutationFn: () => api.post('question-categories/', { subject, name }),
    onSuccess: () => { setName(''); refresh() },
  })
  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`question-categories/${id}/`),
    onSuccess: refresh,
  })
  const error = add.error ?? remove.error

  const submit = (event: FormEvent) => {
    event.preventDefault()
    add.mutate()
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-3xl border border-line bg-card p-5 shadow-xl">
      <h2 className="font-bold">Categories</h2>
      <SelectField label="For subject" value={subject} onChange={setSubject} options={subjects.map((s) => [s.id, s.name])} placeholder="Select…" required />
      <TextField label="Category name" value={name} onChange={(e) => setName(e.target.value)} required />
      <button type="submit" disabled={add.isPending} className="font-semibold text-primary">Add category</button>
      <FormMessage error={error ? apiError(error) : undefined} />
      <ul className="space-y-1">
        {categories.data?.filter((c) => c.subject === subject).map((c) => (
          <li key={c.id} className="flex justify-between">
            {c.name}
            <button type="button" onClick={() => remove.mutate(c.id)} className="text-sm text-red-500">Delete</button>
          </li>
        ))}
      </ul>
    </form>
  )
}