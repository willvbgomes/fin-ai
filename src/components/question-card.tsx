import { Input, type InputProps } from '@/components/input'
import { ArrowLeft, ArrowRight, type LucideIcon } from 'lucide-react'
import { Button } from './button'

export interface QuestionCardProps {
  id: string
  icon: LucideIcon
  title: string
  question: string
  inputProps: InputProps
  submitProps?: {
    label: string
    icon?: string
  }
}

export const QuestionCard = ({
  icon: Icon,
  title,
  question,
  inputProps,
  submitProps,
}: QuestionCardProps) => (
  <div className="bg-card rounded-2xl p-6 shadow-[0.25rem_0.25rem_1rem_rgba(0,0,0,0.2)] sm:p-8">
    <div className="bg-primary mb-4 flex h-15 w-15 items-center justify-center rounded-xl">
      <Icon size={32} className="text-primary-foreground" />
    </div>

    <h2 className="text-primary mb-1 text-xs font-semibold tracking-widest uppercase">
      {title}
    </h2>

    <p className="text-foreground mb-6 text-xl leading-snug font-semibold sm:text-2xl">
      {question}
    </p>

    <form className="flex flex-col gap-4">
      <Input {...inputProps} />

      <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
        <Button
          type="button"
          variant="ghost"
          icon={ArrowLeft}
          className="order-2 flex-1 justify-center rounded-xl py-3 sm:order-1"
        >
          Voltar
        </Button>

        <Button
          type="submit"
          variant="primary"
          icon={!submitProps ? ArrowRight : undefined}
          className="order-1 flex-1 justify-center rounded-xl py-3 sm:order-2"
        >
          {submitProps?.label ?? 'Próximo'}
          {submitProps?.icon}
        </Button>
      </div>
    </form>
  </div>
)
