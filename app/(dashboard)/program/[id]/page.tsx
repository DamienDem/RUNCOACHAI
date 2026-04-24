import { Metadata } from 'next'
import { createServerClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'

export const metadata: Metadata = { title: 'Programme — RunCoach AI' }

interface Props {
  params: { id: string }
}

export default async function ProgramDetailPage({ params }: Props) {
  const supabase = createServerClient()
  const { data: program } = await supabase
    .from('programs')
    .select('*, workouts(*)')
    .eq('id', params.id)
    .single()

  if (!program) notFound()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{program.title}</h1>
        <p className="text-muted-foreground">Objectif : {program.goal}</p>
      </div>
    </div>
  )
}
