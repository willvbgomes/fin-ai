import { ProgressBar } from '@/components/progress-bar'
import { QuestionCard } from '@/components/question-card'
import { simulationFormSteps } from '@/data/simulation'
import { useState } from 'react'

export const SimulationForm = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const currentStep = simulationFormSteps[currentStepIndex]
  const totalSteps = simulationFormSteps.length

  const handleNext = () => {
    if (currentStepIndex + 1 > totalSteps - 1) {
      return
    }

    setCurrentStepIndex(prevStep => prevStep + 1)
  }

  const handleBack = () => {
    if (currentStepIndex === 0) {
      return
    }

    setCurrentStepIndex(prevStep => prevStep - 1)
  }

  return (
    <>
      <ProgressBar currentStep={currentStepIndex + 1} totalSteps={totalSteps} />
      <QuestionCard
        key={currentStep.id}
        {...currentStep}
        onBack={handleBack}
        onNext={handleNext}
        isFirstStep={currentStepIndex === 0}
      />
    </>
  )
}
