import type { InputHTMLAttributes } from 'react'
import { Separator } from './separator'
import { Span } from './span'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  prefix?: string
  suffix?: string
}

export const Input = ({ prefix, suffix, ...props }: InputProps) => (
  <div className="bg-input flex items-center rounded-2xl p-4 shadow-[0.25rem_0.25rem_1rem_rgba(0,0,0,0.2)]">
    {prefix && (
      <>
        <Span>{prefix}</Span>
        <Separator orientation="vertical" />
      </>
    )}

    <input
      className="text-foreground placeholder:text-muted-foreground w-full bg-transparent text-sm outline-none"
      autoFocus
      {...props}
    />

    {suffix && (
      <>
        <Separator orientation="vertical" />
        <Span>{suffix}</Span>
      </>
    )}
  </div>
)
