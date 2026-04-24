import Anthropic from '@anthropic-ai/sdk'
import { SYSTEM_PROMPT, buildUserPrompt } from './prompts/generate-program'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

interface GenerateParams {
  goal: string
  duration_weeks: number
  level: string
  weekly_km?: number
  available_days: number[]
}

export interface AIProgram {
  title: string
  summary: string
  weeks: AIWeek[]
}

interface AIWeek {
  week_number: number
  theme: string
  total_km: number
  workouts: AIWorkout[]
}

interface AIWorkout {
  day: string
  type: 'easy' | 'tempo' | 'interval' | 'long_run' | 'recovery' | 'race'
  title: string
  description: string
  distance_km: number
  duration_minutes: number
  target_pace_min_km: number
  heart_rate_zone: number
  intervals: { reps: number; distance_m: number; rest_seconds: number } | null
}

export async function generateTrainingProgram(params: GenerateParams): Promise<AIProgram> {
  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 8192,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: buildUserPrompt(params) }],
  })

  const content = message.content[0]
  if (content.type !== 'text') throw new Error('Réponse IA invalide')

  return JSON.parse(content.text) as AIProgram
}
