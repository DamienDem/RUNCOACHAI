import { Metadata } from 'next'
import { GenerateForm } from '@/components/program/GenerateForm'

export const metadata: Metadata = { title: 'Générer un programme — RunCoach AI' }

export default function GeneratePage() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold">Générer un programme</h1>
        <p className="text-muted-foreground">Laissez l&apos;IA créer votre plan personnalisé</p>
      </div>
      <GenerateForm />
    </div>
  )
}
