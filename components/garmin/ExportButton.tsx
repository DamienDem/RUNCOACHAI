'use client'

import { type FC, useState } from 'react'
import { useGarmin } from '@/hooks/useGarmin'

interface ExportButtonProps {
  workoutId: string
  exported?: boolean
}

export const ExportButton: FC<ExportButtonProps> = ({ workoutId, exported = false }) => {
  const { exportWorkout, exporting, error } = useGarmin()
  const [success, setSuccess] = useState(false)

  const handleExport = async () => {
    const ok = await exportWorkout(workoutId)
    if (ok) setSuccess(true)
  }

  if (exported || success) {
    return (
      <div className="text-sm text-green-600 font-medium">Exporté vers Garmin</div>
    )
  }

  return (
    <div className="space-y-2">
      <button
        onClick={handleExport}
        disabled={exporting}
        className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm disabled:opacity-50"
      >
        {exporting ? 'Export en cours...' : 'Exporter vers Garmin'}
      </button>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}
