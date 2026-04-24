import { type Database } from './database'

export type Program = Database['public']['Tables']['programs']['Row']
export type ProgramInsert = Database['public']['Tables']['programs']['Insert']
export type ProgramUpdate = Database['public']['Tables']['programs']['Update']

export type Workout = Database['public']['Tables']['workouts']['Row']
export type WorkoutInsert = Database['public']['Tables']['workouts']['Insert']
export type WorkoutUpdate = Database['public']['Tables']['workouts']['Update']

export type WorkoutType = NonNullable<Workout['type']>
export type WorkoutStatus = Workout['status']

export type ProgramWithWorkouts = Program & { workouts: Workout[] }

export type ProgramGoal = '5k' | '10k' | 'semi' | 'marathon' | 'general_fitness'

export const GOAL_LABELS: Record<ProgramGoal, string> = {
  '5k': '5 km',
  '10k': '10 km',
  semi: 'Semi-marathon',
  marathon: 'Marathon',
  general_fitness: 'Forme générale',
}

export const WORKOUT_TYPE_LABELS: Record<WorkoutType, string> = {
  easy: 'Endurance facile',
  tempo: 'Tempo',
  interval: 'Fractionné',
  long_run: 'Sortie longue',
  recovery: 'Récupération',
  race: 'Course',
}

export const WORKOUT_TYPE_COLORS: Record<WorkoutType, string> = {
  easy: 'bg-green-100 text-green-800',
  tempo: 'bg-orange-100 text-orange-800',
  interval: 'bg-red-100 text-red-800',
  long_run: 'bg-blue-100 text-blue-800',
  recovery: 'bg-gray-100 text-gray-800',
  race: 'bg-purple-100 text-purple-800',
}
