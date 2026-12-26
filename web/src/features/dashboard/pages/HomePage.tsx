import { FeatureCard } from '../components/FeatureCard'
import { HeroCard } from '../components/HeroCard'

export function HomePage() {
  return (
    <div className="space-y-6">
      <div className="rise">
        <HeroCard />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <FeatureCard title="Assessments" text="Timed exams with auto-save" delay={120} />
        <FeatureCard title="Progress" text="Subject-wise performance" delay={240} />
        <FeatureCard title="Adaptive practice" text="Coming with AI features" delay={360} />
      </div>
    </div>
  )
}