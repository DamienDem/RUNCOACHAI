import { createServerClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { generateTrainingProgram } from '@/lib/ai/claude'
import { AI_LIMITS } from '@/lib/ai/limits'

const GenerateSchema = z.object({
  goal: z.enum(['5k', '10k', 'semi', 'marathon', 'general_fitness']),
  duration_weeks: z.number().min(4).max(52),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  start_date: z.string(),
  weekly_km: z.number().optional(),
  available_days: z.array(z.number()).min(2).max(7),
})

export async function POST(request: NextRequest) {
  const supabase = createServerClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const parsed = GenerateSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  // Vérification du plan et des limites d'utilisation
  const { data: profile } = await supabase
    .from('profiles')
    .select('subscription_tier')
    .eq('id', user.id)
    .single()

  const tier = (profile?.subscription_tier ?? 'free') as keyof typeof AI_LIMITS
  const limits = AI_LIMITS[tier]

  if (limits.weeks_max !== -1 && parsed.data.duration_weeks > limits.weeks_max) {
    return NextResponse.json(
      { error: `Votre plan limite les programmes à ${limits.weeks_max} semaines` },
      { status: 403 }
    )
  }

  // Vérification du nombre de générations ce mois
  if (limits.programs_per_month !== -1) {
    const startOfMonth = new Date()
    startOfMonth.setDate(1)
    startOfMonth.setHours(0, 0, 0, 0)

    const { count } = await supabase
      .from('ai_usage_logs')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('action', 'generate_program')
      .gte('created_at', startOfMonth.toISOString())

    if ((count ?? 0) >= limits.programs_per_month) {
      return NextResponse.json(
        { error: 'Limite mensuelle de génération atteinte' },
        { status: 429 }
      )
    }
  }

  const aiProgram = await generateTrainingProgram(parsed.data)

  // Sauvegarde du programme en base
  const { data: program, error: programError } = await supabase
    .from('programs')
    .insert({
      user_id: user.id,
      title: aiProgram.title,
      goal: parsed.data.goal,
      duration_weeks: parsed.data.duration_weeks,
      start_date: parsed.data.start_date,
      ai_metadata: parsed.data,
    })
    .select()
    .single()

  if (programError) return NextResponse.json({ error: programError.message }, { status: 500 })

  // Sauvegarde des séances
  const workouts = aiProgram.weeks.flatMap((week) =>
    week.workouts.map((workout) => {
      const workoutDate = new Date(parsed.data.start_date)
      workoutDate.setDate(workoutDate.getDate() + (week.week_number - 1) * 7)
      return {
        program_id: program.id,
        user_id: user.id,
        scheduled_date: workoutDate.toISOString().split('T')[0],
        week_number: week.week_number,
        day_in_week: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].indexOf(workout.day) + 1,
        type: workout.type,
        title: workout.title,
        description: workout.description,
        distance_km: workout.distance_km,
        duration_minutes: workout.duration_minutes,
        target_pace_min_km: workout.target_pace_min_km,
        heart_rate_zone: workout.heart_rate_zone,
        intervals: workout.intervals,
      }
    })
  )

  await supabase.from('workouts').insert(workouts)

  // Log d'utilisation IA
  await supabase.from('ai_usage_logs').insert({
    user_id: user.id,
    action: 'generate_program',
    tokens_used: 0,
  })

  return NextResponse.json({ data: program }, { status: 201 })
}
