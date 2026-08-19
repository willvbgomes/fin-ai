import type { PropsWithChildren } from 'react'

export const SectionTitle = ({ children }: PropsWithChildren) => (
  <h3 className="text-foreground mt-5 mb-1.5 text-sm leading-relaxed font-semibold">
    {children}
  </h3>
)
