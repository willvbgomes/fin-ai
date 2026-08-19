import { Content } from '@/components/content'
import { Error } from '@/components/error'
import { useInsight } from '@/hooks/use-insight'
import Skeleton from 'react-loading-skeleton'

interface InsightCardProps {
  simulationId: string
}

export const InsightCard = ({ simulationId }: InsightCardProps) => {
  const { insight, isLoading, error, fetchInsight } = useInsight(simulationId)
  console.log(insight)

  return (
    <div className="bg-card order-2 rounded-2xl p-6 shadow-[0.25rem_0.25rem_1rem_rgba(0,0,0,0.2)] lg:order-1 lg:col-span-2">
      <div className="mb-3 flex items-center gap-1.5">
        <span>✨</span>
        <span className="text-primary text-xs font-semibold tracking-widest uppercase">
          Insight Financeiro Personalizado
        </span>
      </div>

      {isLoading && (
        <div className="flex">
          <Skeleton
            count={10.5}
            baseColor="var(--skeleton-base-color)"
            highlightColor="var(--skeleton-highlight-color)"
            height={20}
            className="mb-3 flex rounded-lg"
            containerClassName="flex-1"
          />
        </div>
      )}
      {!isLoading && error && (
        <Error
          simulationId={simulationId}
          message={error}
          onRetry={() => fetchInsight(simulationId)}
        />
      )}
      {!isLoading && insight && !error && <Content insight={insight} />}
    </div>
  )
}
