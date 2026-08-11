import { SimulationForm } from '@/components/layout/simulation-form'
import { SimulationHero } from '@/components/layout/simulation-hero'

export const Simulation = () => (
  <div className="mx-auto max-w-xl px-4 py-10 sm:py-14">
    <SimulationHero />
    <SimulationForm />
  </div>
)
