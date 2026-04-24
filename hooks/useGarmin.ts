'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export function useGarmin() {
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function exportWorkout(workoutId: string): Promise<boolean> {
    setExporting(true)
    setError(null)

    try {
      const response = await fetch('/api/garmin/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workout_id: workoutId }),
      })

      if (!response.ok) {
        const data = await response.json() as { error: string }
        throw new Error(data.error)
      }

      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur export Garmin')
      return false
    } finally {
      setExporting(false)
    }
  }

  async function isConnected(): Promise<boolean> {
    const supabase = createClient()
    const { data } = await supabase
      .from('profiles')
      .select('garmin_connected')
      .single()
    return data?.garmin_connected ?? false
  }

  return { exportWorkout, isConnected, exporting, error }
}
