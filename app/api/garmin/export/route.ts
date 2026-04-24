import { createServerClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { mapWorkoutToGarmin } from '@/lib/garmin/workout-mapper'
import { GarminClient } from '@/lib/garmin/client'

const ExportSchema = z.object({
  workout_id: z.string().uuid(),
})

export async function POST(request: NextRequest) {
  const supabase = createServerClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const parsed = ExportSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('garmin_connected, garmin_access_token, garmin_refresh_token')
    .eq('id', user.id)
    .single()

  if (!profile?.garmin_connected || !profile.garmin_access_token) {
    return NextResponse.json({ error: 'Garmin non connecté' }, { status: 400 })
  }

  const { data: workout } = await supabase
    .from('workouts')
    .select('*')
    .eq('id', parsed.data.workout_id)
    .eq('user_id', user.id)
    .single()

  if (!workout) return NextResponse.json({ error: 'Séance introuvable' }, { status: 404 })

  const garminWorkout = mapWorkoutToGarmin(workout)
  const client = new GarminClient(profile.garmin_access_token, profile.garmin_refresh_token ?? '')
  const garminId = await client.exportWorkout(garminWorkout)

  await supabase
    .from('workouts')
    .update({ garmin_workout_id: garminId, garmin_exported_at: new Date().toISOString() })
    .eq('id', workout.id)

  return NextResponse.json({ data: { garmin_workout_id: garminId } })
}
