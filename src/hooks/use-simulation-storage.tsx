import type { SimulationFormData, SimulationRecord } from '@/data/simulation'

const LOCAL_STORAGE_KEY = 'simulation-data'

export const useSimulationStorage = () => {
  const saveFormData = (formData: SimulationFormData) => {
    const id = crypto.randomUUID()
    const createdAt = new Date().toLocaleDateString('pt-BR')
    const record: SimulationRecord = { ...formData, id, createdAt }

    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    const storageData = storage
      ? (JSON.parse(storage) as SimulationRecord[])
      : []

    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify([...storageData, record])
    )

    return id
  }

  const getFormData = (id: string) => {
    const storageData = getStorageData()

    return storageData.find(record => record.id === id) || null
  }

  const updateSimulation = (id: string, data: SimulationRecord) => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    const storageData = storage
      ? (JSON.parse(storage) as SimulationRecord[])
      : []

    const updated = storageData.map(record =>
      record.id === id ? { ...data } : record
    )

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))
  }

  const getStorageData = () => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)

    if (!storage) {
      return null
    }

    const storageData = JSON.parse(storage) as SimulationRecord[]

    return storageData
  }

  const deleteSimulation = (id: string) => {
    const storageData = getStorageData()

    const updated = storageData.filter(record => record.id !== id)
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))

    return updated
  }

  return {
    saveFormData,
    getFormData,
    updateSimulation,
    getStorageData,
    deleteSimulation,
  }
}
