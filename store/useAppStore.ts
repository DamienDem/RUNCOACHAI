import { create } from 'zustand'
import { type Program, type Workout } from '@/types/program'

interface AppState {
  activeProgram: Program | null
  selectedWorkout: Workout | null
  setActiveProgram: (program: Program | null) => void
  setSelectedWorkout: (workout: Workout | null) => void
}

export const useAppStore = create<AppState>((set) => ({
  activeProgram: null,
  selectedWorkout: null,
  setActiveProgram: (program) => set({ activeProgram: program }),
  setSelectedWorkout: (workout) => set({ selectedWorkout: workout }),
}))
