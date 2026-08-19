import type { PropsWithChildren } from 'react'

export const Paragraph = ({ children }: PropsWithChildren) => (
  <p className="text-muted-foreground text-sm leading-relaxed">{children}</p>
)
