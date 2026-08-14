import { ResultHero } from '@/components/layout/result-hero'
import { ResultCard } from '@/components/result-card'
import { useSimulationStorage } from '@/hooks/use-simulation-storage'
import { calcMonthlySavings } from '@/utils'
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
  const monthlySavings = calcMonthlySavings(data)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <ResultHero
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
          value={`R$ ${monthlySavings.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          subtitle="Economia mensal necessária"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="bg-card order-2 rounded-2xl p-6 shadow-[0.25rem_0.25rem_1rem_rgba(0,0,0,0.2)] lg:order-1 lg:col-span-2">
          Painel de Insights
        </div>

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
