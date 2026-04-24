import { type FC } from 'react'
import { type Workout } from '@/types/program'
import { WORKOUT_TYPE_COLORS, WORKOUT_TYPE_LABELS } from '@/types/program'
import { formatDate } from '@/lib/utils/date'
import { formatPace } from '@/lib/utils/pace'

interface WeeklyCalendarProps {
  workouts: Workout[]
  weekNumber: number
}

export const WeeklyCalendar: FC<WeeklyCalendarProps> = ({ workouts, weekNumber }) => {
  const weekWorkouts = workouts.filter((w) => w.week_number === weekNumber)

  return (
    <div className="space-y-4">
      <h3 className="font-semibold">Semaine {weekNumber}</h3>
      <div className="grid gap-3">
        {weekWorkouts.map((workout) => (
          <div key={workout.id} className="border rounded-lg p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {formatDate(workout.scheduled_date)}
              </span>
              {workout.type && (
                <span className={`text-xs px-2 py-1 rounded-full ${WORKOUT_TYPE_COLORS[workout.type]}`}>
                  {WORKOUT_TYPE_LABELS[workout.type]}
                </span>
              )}
            </div>
            <h4 className="font-medium">{workout.title}</h4>
            <div className="flex gap-4 text-sm text-muted-foreground">
              {workout.distance_km && <span>{workout.distance_km} km</span>}
              {workout.duration_minutes && <span>{workout.duration_minutes} min</span>}
              {workout.target_pace_min_km && (
                <span>{formatPace(workout.target_pace_min_km)}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
