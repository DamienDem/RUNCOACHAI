import { type GarminWorkout } from '@/types/garmin'

const GARMIN_API_BASE = 'https://connectapi.garmin.com'

export class GarminClient {
  constructor(
    private readonly accessToken: string,
    private readonly refreshToken: string
  ) {}

  async exportWorkout(workout: GarminWorkout): Promise<string> {
    const response = await fetch(`${GARMIN_API_BASE}/workout-service/workout`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(workout),
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Garmin API error: ${error}`)
    }

    const data = await response.json() as { workoutId: string }
    return data.workoutId
  }

  async getWorkouts(): Promise<unknown[]> {
    const response = await fetch(`${GARMIN_API_BASE}/workout-service/workouts`, {
      headers: { Authorization: `Bearer ${this.accessToken}` },
    })

    if (!response.ok) throw new Error('Erreur récupération workouts Garmin')
    const data = await response.json() as unknown[]
    return data
  }
}
