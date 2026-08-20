import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { SimulationFormData } from './data/simulation'

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

export const formatCurrency = (value: string) => {
  const digitsOnly = value.replace(/\D/g, '')

  if (!digitsOnly) {
    return ''
  }

  const numberValue = parseInt(digitsOnly, 10) / 100

  if (isNaN(numberValue)) {
    return ''
  }

  return numberValue.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export const parseCurrency = (value: string) =>
  parseFloat(value.replace(/\./g, '').replace(',', '.').replace('R$ ', ''))

export const calcMonthlySavings = (data: SimulationFormData) =>
  parseCurrency(data.income) -
  parseCurrency(data.expenses) -
  parseCurrency(data.debts)

export const calcMonthlySavingsNeeded = (data: SimulationFormData) =>
  parseCurrency(data.goalAmount) / parseInt(data.goalDeadline)
