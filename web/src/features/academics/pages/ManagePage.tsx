import { useState } from 'react'
import { Navigate, useParams } from 'react-router'

import type { Role } from '../../../types/user'
import { useSession } from '../../auth/hooks/useSession'
import { ResourceForm } from '../components/ResourceForm'
import { ResourceList } from '../components/ResourceList'
import { ResourceTabs } from '../components/ResourceTabs'
import { resources } from '../config/resources'
import { useCatalog } from '../hooks/useCatalog'
import type { ResourceKey, Row } from '../types'

function Panel({ resource }: { resource: ResourceKey }) {
  const catalog = useCatalog(resource)
  const [editing, setEditing] = useState<Row | null>(null)

  if (catalog.isPending) return <p role="status">Loading…</p>
  if (catalog.isError) return <p role="alert">Could not load records.</p>

  return (
    <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold">{resources[resource].title}</h1>
        <ResourceList resource={resource} catalog={catalog} onEdit={setEditing} />
      </section>
      <ResourceForm
        key={editing?.id ?? 'new'}
        resource={resource}
        catalog={catalog}
        editing={editing}
        onDone={() => setEditing(null)}
      />
    </div>
  )
}

function canWrite(key: string | undefined, role: Role): key is ResourceKey {
  return !!key && key in resources && resources[key as ResourceKey].writers.includes(role)
}

export function ManagePage() {
  const { resource } = useParams()
  const { data: user } = useSession()

  if (!user) return null
  if (!canWrite(resource, user.role)) return <Navigate to="/manage/courses" replace />

  return (
    <div className="space-y-6">
      <ResourceTabs role={user.role} />
      <Panel key={resource} resource={resource} />
    </div>
  )
}