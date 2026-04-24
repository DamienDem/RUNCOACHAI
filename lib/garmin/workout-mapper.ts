import { type Workout } from '@/types/program'
import { type GarminWorkout, type GarminSegment } from '@/types/garmin'

export function mapWorkoutToGarmin(workout: Workout): GarminWorkout {
  return {
    workoutName: workout.title,
    sport: 'RUNNING',
    estimatedDurationInSecs: (workout.duration_minutes ?? 0) * 60,
    workoutSegments: buildSegments(workout),
  }
}

function buildSegments(workout: Workout): GarminSegment[] {
  if (workout.intervals) {
    const intervals = workout.intervals as { reps: number; distance_m: number; rest_seconds: number }
    return [
      { type: 'WarmUp', duration: 600 },
      {
        type: 'Repeat',
        repeatCount: intervals.reps,
        steps: [
          { type: 'Interval', distance: intervals.distance_m },
          { type: 'Recovery', duration: intervals.rest_seconds },
        ],
      },
      { type: 'CoolDown', duration: 600 },
    ]
  }
  return [{ type: 'Run', distance: (workout.distance_km ?? 0) * 1000 }]
}
