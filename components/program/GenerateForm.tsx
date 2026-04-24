'use client'

import { type FC, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { LoadingSpinner } from '@/components/shared/LoadingSpinner'
import { GOAL_LABELS } from '@/types/program'

const schema = z.object({
  goal: z.enum(['5k', '10k', 'semi', 'marathon', 'general_fitness']),
  duration_weeks: z.number().min(4).max(52),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  start_date: z.string(),
  weekly_km: z.number().optional(),
  available_days: z.array(z.number()).min(2),
})

type FormData = z.infer<typeof schema>

const DAYS = [
  { value: 1, label: 'Lundi' },
  { value: 2, label: 'Mardi' },
  { value: 3, label: 'Mercredi' },
  { value: 4, label: 'Jeudi' },
  { value: 5, label: 'Vendredi' },
  { value: 6, label: 'Samedi' },
  { value: 7, label: 'Dimanche' },
]

export const GenerateForm: FC = () => {
  const router = useRouter()
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      goal: '10k',
      duration_weeks: 12,
      level: 'intermediate',
      start_date: new Date().toISOString().split('T')[0],
      available_days: [1, 3, 5],
    },
  })

  const selectedDays = watch('available_days') ?? []

  const toggleDay = (day: number) => {
    const current = selectedDays
    const updated = current.includes(day) ? current.filter((d) => d !== day) : [...current, day]
    setValue('available_days', updated)
  }

  const onSubmit = async (data: FormData) => {
    setGenerating(true)
    setError(null)
    try {
      const response = await fetch('/api/ai/generate-program', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, start_date: new Date(data.start_date).toISOString() }),
      })
      const result = await response.json() as { data?: { id: string }; error?: string }
      if (!response.ok) throw new Error(result.error ?? 'Erreur génération')
      router.push(`/program/${result.data!.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur inattendue')
    } finally {
      setGenerating(false)
    }
  }

  if (generating) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <LoadingSpinner size="lg" />
        <p className="text-muted-foreground">L&apos;IA génère votre programme personnalisé...</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {error && (
        <div className="p-4 bg-destructive/10 text-destructive rounded-md text-sm">{error}</div>
      )}

      <div className="space-y-2">
        <label className="text-sm font-medium">Objectif</label>
        <select {...register('goal')} className="w-full border rounded-md p-2">
          {Object.entries(GOAL_LABELS).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Niveau</label>
        <select {...register('level')} className="w-full border rounded-md p-2">
          <option value="beginner">Débutant</option>
          <option value="intermediate">Intermédiaire</option>
          <option value="advanced">Avancé</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Durée du programme (semaines)</label>
        <input
          type="number"
          {...register('duration_weeks', { valueAsNumber: true })}
          className="w-full border rounded-md p-2"
          min={4}
          max={52}
        />
        {errors.duration_weeks && (
          <p className="text-sm text-destructive">{errors.duration_weeks.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Date de début</label>
        <input
          type="date"
          {...register('start_date')}
          className="w-full border rounded-md p-2"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Jours disponibles</label>
        <div className="flex flex-wrap gap-2">
          {DAYS.map((day) => (
            <button
              key={day.value}
              type="button"
              onClick={() => toggleDay(day.value)}
              className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                selectedDays.includes(day.value)
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'border-border hover:bg-accent'
              }`}
            >
              {day.label}
            </button>
          ))}
        </div>
        {errors.available_days && (
          <p className="text-sm text-destructive">Sélectionnez au moins 2 jours</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
      >
        Générer mon programme IA
      </button>
    </form>
  )
}
