import { useHealth } from '../api/useHealth'
import { ServiceCard } from '../components/ServiceCard'

export function StatusPage() {
  const { data, isPending, isError, refetch } = useHealth()

  if (isPending) return <p role="status">Checking services…</p>

  if (isError) {
    return (
      <div role="alert" className="space-y-4 text-center">
        <p>Could not reach the server.</p>
        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-xl bg-primary px-5 py-3 font-semibold text-white"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="rise mx-auto max-w-md space-y-3">
      <h1 className="text-2xl font-bold">System status</h1>
      <ServiceCard name="API" healthy={data.status === 'ok'} />
      <ServiceCard name="Database" healthy={data.database === 'ok'} />
    </div>
  )
}