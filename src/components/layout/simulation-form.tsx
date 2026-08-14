import { ProgressBar } from '@/components/progress-bar'
import { QuestionCard } from '@/components/question-card'
import { simulationFormSteps, type SimulationFormData } from '@/data/simulation'
import { useSimulationStorage } from '@/hooks/use-simulation-storage'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const SimulationForm = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const currentStep = simulationFormSteps[currentStepIndex]
  const totalSteps = simulationFormSteps.length
  const [formData, setFormData] = useState<SimulationFormData>({})
  const { saveFormData } = useSimulationStorage()
  const navigate = useNavigate()

  const handleNext = (value: string) => {
    const updatedFormData = {
      ...formData,
      [currentStep.id]: value,
    }

    setFormData(updatedFormData)

    if (currentStepIndex + 1 > totalSteps - 1) {
      const id = saveFormData(updatedFormData)
      navigate(`/result/${id}`)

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
