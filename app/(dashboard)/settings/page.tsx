import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Paramètres — RunCoach AI' }

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold">Paramètres</h1>
        <p className="text-muted-foreground">Gérez votre compte et vos préférences</p>
      </div>
    </div>
  )
}
