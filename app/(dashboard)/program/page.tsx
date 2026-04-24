import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Mes programmes — RunCoach AI' }

export default function ProgramPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Mes programmes</h1>
          <p className="text-muted-foreground">Gérez vos plans d&apos;entraînement</p>
        </div>
        <Link
          href="/program/generate"
          className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md"
        >
          Nouveau programme
        </Link>
      </div>
    </div>
  )
}
