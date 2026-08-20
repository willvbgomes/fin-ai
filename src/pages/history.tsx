import { HistoryCard } from '@/components/history-card'
import { PageHero } from '@/components/layout/page-hero'
import { useSimulationStorage } from '@/hooks/use-simulation-storage'

export const History = () => {
  const { getStoragedData } = useSimulationStorage()
  const data = getStoragedData()

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <PageHero
        title="Histórico de Simulações"
        subtitle="Com base no seu perfil financeiro e objetivos."
      />

      <div className="flex flex-col gap-6">
        {data?.map(simulation => (
          <HistoryCard key={simulation.id} data={simulation} />
        ))}
      </div>
    </div>
  )
}
