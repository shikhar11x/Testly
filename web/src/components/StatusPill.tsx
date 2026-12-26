export function StatusPill({ healthy }: { healthy: boolean }) {
  const color = healthy
    ? 'bg-emerald-500/15 text-emerald-600'
    : 'bg-red-500/15 text-red-600'
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ${color}`}>
      {healthy ? 'Operational' : 'Unavailable'}
    </span>
  )
}