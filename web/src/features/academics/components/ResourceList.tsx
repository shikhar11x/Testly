import { useMutation, useQueryClient } from '@tanstack/react-query'

import { TiltCard } from '../../../components/TiltCard'
import { apiError } from '../../../services/apiError'
import { deleteRow } from '../api/academics'
import { sources } from '../config/sources'
import type { useCatalog } from '../hooks/useCatalog'
import type { ResourceKey, Row } from '../types'

type Props = {
  resource: ResourceKey
  catalog: ReturnType<typeof useCatalog>
  onEdit: (row: Row) => void
}

export function ResourceList({ resource, catalog, onEdit }: Props) {
  const client = useQueryClient()
  const remove = useMutation({
    mutationFn: (id: string) => deleteRow(sources[resource].path, id),
    onSuccess: () => client.invalidateQueries({ queryKey: ['catalog'] }),
  })
  const rows = catalog.data[resource] ?? []

  if (rows.length === 0) return <p className="text-muted">Nothing here yet.</p>

  return (
    <div className="space-y-3">
      {remove.error && <p role="alert" className="text-red-500">{apiError(remove.error)}</p>}
      {rows.map((row) => (
        <TiltCard key={row.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-card p-4 shadow-lg">
          <span className="mr-auto font-semibold">
            {sources[resource].label(row, catalog.lookup)}
          </span>
          <button type="button" onClick={() => onEdit(row)} className="font-semibold text-primary">
            Edit
          </button>
          <button
            type="button"
            onClick={() => window.confirm('Delete this record?') && remove.mutate(row.id)}
            className="font-semibold text-red-500"
          >
            Delete
          </button>
        </TiltCard>
      ))}
    </div>
  )
}