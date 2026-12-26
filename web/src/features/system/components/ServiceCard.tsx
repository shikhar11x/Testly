import { StatusPill } from '../../../components/StatusPill'
import { TiltCard } from '../../../components/TiltCard'

export function ServiceCard({ name, healthy }: { name: string; healthy: boolean }) {
  return (
    <TiltCard className="flex items-center justify-between rounded-2xl border border-line bg-card p-5 shadow-lg">
      <span className="font-bold">{name}</span>
      <StatusPill healthy={healthy} />
    </TiltCard>
  )
}