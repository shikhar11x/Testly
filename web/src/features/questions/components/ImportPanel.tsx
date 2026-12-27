import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

import { FormMessage } from '../../../components/FormMessage'
import { SelectField } from '../../../components/SelectField'
import { api } from '../../../services/api'
import { apiError, firstMessage } from '../../../services/apiError'
import type { Named } from '../types'

type Result = { valid: number; created: number; errors: { row: number; errors: unknown }[] }

export function ImportPanel({ subjects }: { subjects: Named[] }) {
  const [subject, setSubject] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const client = useQueryClient()
  const run = useMutation({
    mutationFn: async (dryRun: boolean) => {
      const body = new FormData()
      body.append('file', file!)
      body.append('subject', subject)
      body.append('dry_run', String(dryRun))
      return (await api.post<Result>('questions/import/', body)).data
    },
    onSuccess: () => client.invalidateQueries({ queryKey: ['questions'] }),
  })
  const result = run.data
  const ready = !!result && !result.errors.length && !result.created

  return (
    <section className="space-y-3 rounded-3xl border border-line bg-card p-5 shadow-xl">
      <h2 className="font-bold">Bulk import</h2>
      <SelectField label="Import into" value={subject} onChange={(v) => { setSubject(v); run.reset() }} options={subjects.map((s) => [s.id, s.name])} placeholder="Select…" />
      <input type="file" accept=".csv,.xlsx" aria-label="Import file" onChange={(e) => { setFile(e.target.files?.[0] ?? null); run.reset() }} />
      <button type="button" disabled={!file || !subject || run.isPending} onClick={() => run.mutate(true)} className="font-semibold text-primary disabled:opacity-50">
        Check file
      </button>
      {ready && (
        <button type="button" disabled={run.isPending} onClick={() => run.mutate(false)} className="block font-semibold text-primary">
          Import {result.valid} questions
        </button>
      )}
      <FormMessage
        error={run.error ? apiError(run.error) : undefined}
        success={result?.created ? `${result.created} questions imported.` : undefined}
      />
      {result?.errors.map((item) => (
        <p key={item.row} className="text-sm text-red-500">Row {item.row}: {firstMessage(item.errors)}</p>
      ))}
    </section>
  )
}