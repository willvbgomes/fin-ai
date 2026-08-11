import { cn } from '@/utils'

type SeparatorProps = {
  orientation?: 'horizontal' | 'vertical'
  spacing?: number
  className?: string
}

export const Separator = ({
  orientation = 'horizontal',
  spacing = 16,
  className,
}: SeparatorProps) => {
  const style =
    orientation === 'horizontal'
      ? { marginTop: spacing, marginBottom: spacing }
      : { marginLeft: spacing, marginRight: spacing }

  const classNamesByOrientation = {
    horizontal: 'w-full h-px',
    vertical: 'self-stretch w-px',
  }

  return (
    <div
      role="separator"
      aria-orientation={orientation}
      style={style}
      className={cn(
        'bg-border',
        classNamesByOrientation[orientation],
        className
      )}
    />
  )
}
