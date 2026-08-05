import { cn } from '@/utils'
import type { LucideIcon } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: 'primary' | 'secondary' | 'ghost'
  icon?: LucideIcon
}

const baseClasses =
  'flex cursor-pointer items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-80'

const variantClasses = {
  primary: 'bg-primary text-primary-foreground font-semibold rounded-xl',
  secondary: 'bg-secondary-button border-border rounded-3xl border',
  ghost: 'text-foreground rounded-lg',
}

export const Button = ({
  variant,
  icon: Icon,
  children,
  className,
  ...props
}: ButtonProps) => (
  <button
    {...props}
    className={cn(baseClasses, variantClasses[variant], className)}
  >
    {Icon && <Icon size={20} strokeWidth={1.5} />}
    {children}
  </button>
)
