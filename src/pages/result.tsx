import { InsightCard } from '@/components/insight-card'
import { PageHero } from '@/components/layout/page-hero'
import { ResultCard } from '@/components/result-card'
import { useSimulationStorage } from '@/hooks/use-simulation-storage'
import { calcMonthlySavingsNeeded } from '@/utils'
import {
  CalendarClock,
  CreditCardIcon,
  Goal,
  Landmark,
  PiggyBank,
  Wallet,
} from 'lucide-react'
import { useParams } from 'react-router-dom'

export const Result = () => {
  const { id } = useParams<{ id: string }>()
  const { getFormData } = useSimulationStorage()
  const data = id ? getFormData(id) : null

  if (!data) {
    return <p>Simulação não encontrada!</p>
  }
  const monthlySavingsNeeded = calcMonthlySavingsNeeded(data)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <PageHero
        title="Resultado da sua simulação"
        subtitle="Com base no seu perfil financeiro e objetivos."
      />

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ResultCard
          icon={Goal}
          label="Custo da Meta"
          value={data.goalAmount}
          subtitle={data.goalName}
        />

        <ResultCard
          icon={CalendarClock}
          label="Prazo"
          value={`${data.goalDeadline} meses`}
          subtitle="Prazo para atingir a meta"
        />

        <ResultCard
          variant="primary"
          icon={PiggyBank}
          label="Economia Mensal"
          value={`R$ ${monthlySavingsNeeded.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          subtitle="Economia mensal necessária"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <InsightCard simulationId={data.id} />

        <div className="order-1 flex flex-col gap-6 lg:order-2">
          <ResultCard
            icon={Wallet}
            label="Renda Mensal"
            value={data.income}
            subtitle="Renda total bruta por mês"
          />

          <ResultCard
            icon={CreditCardIcon}
            label="Custos Fixos de Vida"
            value={data.expenses}
            subtitle="Gastos essenciais por mês"
          />

          <ResultCard
            icon={Landmark}
            label="Dívida / Parcelas"
            value={data.debts}
            subtitle="Valor comprometido em parcelas / empréstimo"
          />
        </div>
      </div>
    </div>
  )
}
