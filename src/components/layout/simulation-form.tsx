import { ProgressBar } from '@/components/progress-bar'
import { QuestionCard } from '@/components/question-card'
import { simulationFormSteps } from '@/data/simulation'

export const SimulationForm = () => {
  const currentStep = simulationFormSteps[0]

  return (
    <>
      <ProgressBar currentStep={1} totalSteps={simulationFormSteps.length} />
      <QuestionCard key={currentStep.id} {...currentStep} />
    </>
  )
}
