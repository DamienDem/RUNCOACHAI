import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Calendrier — RunCoach AI' }

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Calendrier</h1>
        <p className="text-muted-foreground">Toutes vos séances planifiées</p>
      </div>
    </div>
  )
}
