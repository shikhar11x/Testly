import { TiltCard } from '../../../components/TiltCard'

type Props = { title: string; text: string; delay: number }

export function FeatureCard({ title, text, delay }: Props) {
  return (
    <div className="rise" style={{ animationDelay: `${delay}ms` }}>
      <TiltCard className="h-full rounded-2xl border border-line bg-card p-6 shadow-lg">
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="mt-2 text-muted">{text}</p>
      </TiltCard>
    </div>
  )
}