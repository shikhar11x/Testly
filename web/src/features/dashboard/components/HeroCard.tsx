import { BrandMark } from '../../../components/BrandMark'
import { TiltCard } from '../../../components/TiltCard'

export function HeroCard() {
  return (
    <TiltCard className="rounded-3xl bg-linear-to-br from-deep to-primary p-8 text-center text-white shadow-2xl shadow-primary/30 sm:p-12">
      <div className="float mb-6 flex justify-center">
        <BrandMark large />
      </div>
      <h1 className="text-3xl font-bold sm:text-4xl">
        Smarter assessments, clearer progress.
      </h1>
    </TiltCard>
  )
}