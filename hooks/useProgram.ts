'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { type Program, type ProgramWithWorkouts } from '@/types/program'

export function usePrograms() {
  const [programs, setPrograms] = useState<Program[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPrograms = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('programs')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) setError(error.message)
      else setPrograms(data ?? [])
      setLoading(false)
    }

    fetchPrograms()
  }, [])

  return { programs, loading, error }
}

export function useProgram(id: string) {
  const [program, setProgram] = useState<ProgramWithWorkouts | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProgram = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('programs')
        .select('*, workouts(*)')
        .eq('id', id)
        .single()

      if (error) setError(error.message)
      else setProgram(data as ProgramWithWorkouts)
      setLoading(false)
    }

    fetchProgram()
  }, [id])

  return { program, loading, error }
}
