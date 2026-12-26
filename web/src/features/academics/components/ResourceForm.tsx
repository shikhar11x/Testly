import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'

import { Button } from '../../../components/Button'
import { FormMessage } from '../../../components/FormMessage'
import { apiError } from '../../../services/apiError'
import { saveRow } from '../api/academics'
import { resources } from '../config/resources'
import { sources } from '../config/sources'
import type { useCatalog } from '../hooks/useCatalog'
import type { ResourceKey, Row } from '../types'
import { FieldInput } from './FieldInput'

type Props = {
  resource: ResourceKey
  catalog: ReturnType<typeof useCatalog>
  editing: Row | null
  onDone: () => void
}

export function ResourceForm({ resource, catalog, editing, onDone }: Props) {
  const { fields } = resources[resource]
  const initial = () =>
    Object.fromEntries(fields.map((f) => [f.name, String(editing?.[f.name] ?? '')]))
  const [values, setValues] = useState<Record<string, string>>(initial)
  const client = useQueryClient()
  const save = useMutation({
    mutationFn: () => saveRow(sources[resource].path, values, editing?.id),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['catalog'] })
      setValues(Object.fromEntries(fields.map((f) => [f.name, ''])))
      onDone()
    },
  })

  const change = (name: string, value: string) => {
    const next = { ...values, [name]: value }
    for (const f of fields) if (f.dependsOn?.field === name) next[f.name] = ''
    setValues(next)
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    save.mutate()
  }

  return (
    <form onSubmit={submit} className="rise h-fit space-y-3 rounded-3xl border border-line bg-card p-6 shadow-xl shadow-primary/10">
      <h2 className="text-lg font-bold">{editing ? 'Edit' : 'Add new'}</h2>
      {fields.map((field) => (
        <FieldInput
          key={field.name}
          field={field}
          values={values}
          catalog={catalog}
          onChange={(value) => change(field.name, value)}
        />
      ))}
      <FormMessage error={save.error ? apiError(save.error) : undefined} />
      <Button type="submit" disabled={save.isPending}>
        {editing ? 'Save' : 'Add'}
      </Button>
      {editing && (
        <button type="button" onClick={onDone} className="w-full text-sm font-semibold">
          Cancel
        </button>
      )}
    </form>
  )
}