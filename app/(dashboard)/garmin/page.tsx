import { Metadata } from 'next'
import { GarminConnect } from '@/components/garmin/GarminConnect'

export const metadata: Metadata = { title: 'Garmin Connect — RunCoach AI' }

export default function GarminPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold">Garmin Connect</h1>
        <p className="text-muted-foreground">Synchronisez vos séances avec votre montre</p>
      </div>
      <GarminConnect />
    </div>
  )
}
