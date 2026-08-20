import type { SimulationFormData, SimulationRecord } from '@/data/simulation'

const LOCAL_STORAGE_KEY = 'simulation-data'

export const useSimulationStorage = () => {
  const saveFormData = (formData: SimulationFormData) => {
    const id = crypto.randomUUID()
    const createdAt = new Date().toLocaleDateString('pt-BR')
    const record: SimulationRecord = { ...formData, id, createdAt }

    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    const storagedData = storage
      ? (JSON.parse(storage) as SimulationRecord[])
      : []

    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify([...storagedData, record])
    )

    return id
  }

  const getFormData = (id: string) => {
    const storagedData = getStoragedData()

    return storagedData.find(record => record.id === id) || null
  }

  const updateSimulation = (id: string, data: SimulationRecord) => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    const storagedData = storage
      ? (JSON.parse(storage) as SimulationRecord[])
      : []

    const updated = storagedData.map(record =>
      record.id === id ? { ...data } : record
    )

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))
  }

  const getStoragedData = () => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)

    if (!storage) {
      return null
    }

    const storagedData = JSON.parse(storage) as SimulationRecord[]

    return storagedData
  }

  return {
    saveFormData,
    getFormData,
    updateSimulation,
    getStoragedData,
  }
}
