import { type FC } from 'react'
import { type Workout } from '@/types/program'
import { WORKOUT_TYPE_COLORS, WORKOUT_TYPE_LABELS } from '@/types/program'
import { formatPace } from '@/lib/utils/pace'
import { ExportButton } from '@/components/garmin/ExportButton'

interface WorkoutDetailProps {
  workout: Workout
}

export const WorkoutDetail: FC<WorkoutDetailProps> = ({ workout }) => {
  const intervals = workout.intervals as { reps: number; distance_m: number; rest_seconds: number } | null

  return (
    <div className="border rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">{workout.title}</h2>
        {workout.type && (
          <span className={`text-sm px-3 py-1 rounded-full ${WORKOUT_TYPE_COLORS[workout.type]}`}>
            {WORKOUT_TYPE_LABELS[workout.type]}
          </span>
        )}
      </div>

      {workout.description && (
        <p className="text-muted-foreground">{workout.description}</p>
      )}

      <div className="grid grid-cols-2 gap-4 text-sm">
        {workout.distance_km && (
          <div>
            <p className="text-muted-foreground">Distance</p>
            <p className="font-medium">{workout.distance_km} km</p>
          </div>
        )}
        {workout.duration_minutes && (
          <div>
            <p className="text-muted-foreground">Durée</p>
            <p className="font-medium">{workout.duration_minutes} min</p>
          </div>
        )}
        {workout.target_pace_min_km && (
          <div>
            <p className="text-muted-foreground">Allure cible</p>
            <p className="font-medium">{formatPace(workout.target_pace_min_km)}</p>
          </div>
        )}
        {workout.heart_rate_zone && (
          <div>
            <p className="text-muted-foreground">Zone FC</p>
            <p className="font-medium">Zone {workout.heart_rate_zone}</p>
          </div>
        )}
      </div>

      {intervals && (
        <div className="bg-muted rounded-lg p-4 space-y-2">
          <p className="font-medium text-sm">Fractionné</p>
          <p className="text-sm text-muted-foreground">
            {intervals.reps}× {intervals.distance_m}m — récup {intervals.rest_seconds}s
          </p>
        </div>
      )}

      <ExportButton workoutId={workout.id} exported={!!workout.garmin_workout_id} />
    </div>
  )
}
