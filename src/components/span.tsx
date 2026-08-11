import type { PropsWithChildren } from 'react'

export const Span = ({ children }: PropsWithChildren) => (
  <span className="text-muted-foreground text-sm font-medium">{children}</span>
)
