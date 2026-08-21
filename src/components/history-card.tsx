import type { SimulationRecord } from '@/data/simulation'
import { calcMonthlySavingsNeeded } from '@/utils'
import { Goal, SquareArrowOutUpRight, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from './button'
import { Separator } from './separator'

interface DetailsProps {
  title: string
  value: string
}

interface HistoryCardProps {
  data: SimulationRecord
  onDelete: (id: string) => void
}

const Details = ({ title, value }: DetailsProps) => (
  <div className="flex flex-col">
    <span className="text-muted-foreground text-xs leading-relaxed font-semibold uppercase lg:text-[0.625rem]">
      {title}
    </span>
    <span className="text-base font-semibold lg:text-sm">{value}</span>
  </div>
)

export const HistoryCard = ({ data, onDelete }: HistoryCardProps) => {
  const monthlySavingsNeeded = calcMonthlySavingsNeeded(data)
  const navigate = useNavigate()

  const handleDetails = (id: string) => navigate(`/result/${id}`)

  return (
    <div className="bg-card flex flex-col items-start justify-between gap-6 rounded-2xl p-6 shadow-[0.25rem_0.25rem_1rem_rgba(0,0,0,0.2)] lg:flex-row lg:items-center">
      <div className="text-primary bg-primary/20 rounded-xl p-2.5">
        <Goal size={20} strokeWidth={1.5} />
      </div>

      <div className="-mb-5 grid grow grid-cols-1 gap-5 lg:mb-0 lg:grid-cols-4 lg:gap-0">
        <div className="flex flex-col">
          <span className="text-base leading-relaxed font-semibold lg:text-sm">
            {data.goalName}
          </span>
          <span className="text-muted-foreground text-sm lg:text-xs">
            {data.createdAt}
          </span>
        </div>

        <Details title="Custo da Meta" value={`R$ ${data.goalAmount}`} />

        <Details title="Prazo" value={`${data.goalDeadline} meses`} />

        <Details
          title="Economia Mensal"
          value={`R$ ${monthlySavingsNeeded.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`}
        />
      </div>

      <Separator orientation="horizontal" className="self-center lg:hidden" />
      <Separator orientation="vertical" className="hidden lg:block" />

      <div className="-mt-6 grid grid-cols-[1fr_auto_1fr] self-center lg:mt-0 lg:-ml-8 lg:grid-cols-[auto_1fr]">
        <Button
          variant="ghost"
          icon={Trash2}
          className="mx-3 text-red-500"
          onClick={() => onDelete(data.id)}
        />

        <Separator orientation="vertical" className="lg:hidden" />

        <Button
          variant="secondary"
          icon={SquareArrowOutUpRight}
          className="hidden text-xs lg:flex"
          onClick={() => handleDetails(data.id)}
        >
          Ver Detalhes
        </Button>

        <Button
          variant="ghost"
          icon={SquareArrowOutUpRight}
          className="text-sm lg:hidden"
          onClick={() => handleDetails(data.id)}
        >
          Ver Detalhes
        </Button>
      </div>
    </div>
  )
}
