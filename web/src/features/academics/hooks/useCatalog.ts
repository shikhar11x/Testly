import { useQueries } from '@tanstack/react-query'

import { fetchAll } from '../api/academics'
import { resources } from '../config/resources'
import { sources } from '../config/sources'
import type { Lookup, ResourceKey, Row, SourceKey } from '../types'

function collect(key: SourceKey, found = new Set<SourceKey>()) {
  if (found.has(key)) return found
  found.add(key)
  if (key in resources) {
    for (const field of resources[key as ResourceKey].fields) {
      if (field.source) collect(field.source, found)
    }
  }
  return found
}

export function useCatalog(key: ResourceKey) {
  const keys = [...collect(key)]
  const results = useQueries({
    queries: keys.map((source) => ({
      queryKey: ['catalog', source],
      queryFn: () => fetchAll(sources[source].path, sources[source].params),
    })),
  })
  const data: Partial<Record<SourceKey, Row[]>> = Object.fromEntries(
    keys.map((source, index) => [source, results[index].data ?? []]),
  )
  const find = (source: SourceKey, id: string | number) =>
    data[source]?.find((row) => row.id === String(id))
  const lookup: Lookup = (source, id) => {
    const row = find(source, id)
    return row ? sources[source].label(row, lookup) : '…'
  }

  return {
    data,
    find,
    lookup,
    isPending: results.some((result) => result.isPending),
    isError: results.some((result) => result.isError),
  }
}