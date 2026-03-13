import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAppStore = create(
  persist(
    (set) => ({
      campanaActual: '',
      fechaInicio: '',
      fechaFin: '',
      setCampanaActual: (campana) => set({ campanaActual: campana }),
      setFechaInicio: (fecha) => set({ fechaInicio: fecha }),
      setFechaFin: (fecha) => set({ fechaFin: fecha }),
    }),
    {
      name: 'aurelia-app-storage',
    }
  )
)

export default useAppStore
