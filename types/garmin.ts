export interface GarminWorkout {
  workoutName: string
  sport: 'RUNNING'
  estimatedDurationInSecs: number
  workoutSegments: GarminSegment[]
}

export type GarminSegment =
  | { type: 'WarmUp'; duration: number }
  | { type: 'CoolDown'; duration: number }
  | { type: 'Run'; distance: number }
  | { type: 'Repeat'; repeatCount: number; steps: GarminStep[] }

export type GarminStep =
  | { type: 'Interval'; distance: number }
  | { type: 'Recovery'; duration: number }

export interface GarminOAuthTokens {
  access_token: string
  access_token_secret: string
  refresh_token?: string
}
