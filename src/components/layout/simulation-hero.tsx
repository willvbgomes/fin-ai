import PiggyBankImage from '@/assets/images/piggy-bank.png'

export const SimulationHero = () => (
  <div className="mb-8 text-center">
    <div className="flex flex-col items-center justify-between sm:flex-row">
      <h1 className="text-foreground text-3xl font-semibold sm:text-4xl">
        Vamos planejar seu futuro
      </h1>

      <img
        src={PiggyBankImage}
        alt="Imagem de um cofre porquinho"
        aria-hidden="true"
        className="my-4 h-14 w-14 sm:h-16 sm:w-16"
      />
    </div>

    <p className="text-muted-foreground text-sm">
      Responda algumas questões para ter insights financeiros personalizados
    </p>
  </div>
)
