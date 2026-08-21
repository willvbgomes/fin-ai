import { Button } from '@/components/button'
import { HistoryCard } from '@/components/history-card'
import { PageHero } from '@/components/layout/page-hero'
import { useSimulationStorage } from '@/hooks/use-simulation-storage'
import { TrendingUp } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const History = () => {
  const { getStorageData, deleteSimulation } = useSimulationStorage()
  const [historyData, setHistoryData] = useState(getStorageData())
  const navigate = useNavigate()

  const handleSimulation = () => {
    navigate('/')
  }

  const handleDelete = (id: string) => {
    const updated = deleteSimulation(id)
    setHistoryData(updated)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <PageHero
        title="Histórico de Simulações"
        subtitle="Com base no seu perfil financeiro e objetivos."
      />

      {!historyData || historyData.length === 0 ? (
        <div className="flex h-[60dvh] flex-col items-center justify-center gap-6">
          <p className="text-lg font-semibold">Nenhuma simulação encontrada.</p>

          <Button
            variant="primary"
            icon={TrendingUp}
            onClick={handleSimulation}
          >
            Primeira simulação
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {historyData.map(simulation => (
            <HistoryCard
              key={simulation.id}
              data={simulation}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}
