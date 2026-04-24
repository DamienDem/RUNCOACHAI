import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Dashboard — RunCoach AI' }

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Votre entraînement cette semaine</p>
      </div>
    </div>
  )
}
