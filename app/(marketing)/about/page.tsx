import { Metadata } from 'next'

export const metadata: Metadata = { title: 'À propos — RunCoach AI' }

export default function AboutPage() {
  return (
    <main className="min-h-screen py-20 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold">À propos de RunCoach AI</h1>
        <p className="text-lg text-muted-foreground">
          RunCoach AI combine l&apos;expertise en entraînement sportif et l&apos;intelligence
          artificielle pour créer des programmes adaptés à chaque coureur.
        </p>
      </div>
    </main>
  )
}
