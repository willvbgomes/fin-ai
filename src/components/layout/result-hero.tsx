interface ResultHeroProps {
  title: string
  subtitle: string
}

export const ResultHero = ({ title, subtitle }: ResultHeroProps) => (
  <>
    <h1 className="text-foreground mb-1 text-2xl font-semibold sm:text-3xl">
      {title}
    </h1>

    <p className="text-muted-foreground mb-8 text-sm">{subtitle}</p>
  </>
)
