import { type FC } from 'react'
import Link from 'next/link'
import { type Program } from '@/types/program'
import { GOAL_LABELS } from '@/types/program'
import { formatDate } from '@/lib/utils/date'

interface ProgramCardProps {
  program: Program
  onExport?: (id: string) => void
}

export const ProgramCard: FC<ProgramCardProps> = ({ program, onExport }) => {
  const statusColors = {
    active: 'bg-green-100 text-green-800',
    paused: 'bg-yellow-100 text-yellow-800',
    completed: 'bg-blue-100 text-blue-800',
    archived: 'bg-gray-100 text-gray-800',
  }

  return (
    <div className="border rounded-xl p-6 space-y-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-lg">{program.title}</h3>
          <p className="text-sm text-muted-foreground">
            {GOAL_LABELS[program.goal as keyof typeof GOAL_LABELS] ?? program.goal}
          </p>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[program.status]}`}>
          {program.status}
        </span>
      </div>
      <div className="text-sm text-muted-foreground space-y-1">
        <p>{program.duration_weeks} semaines</p>
        <p>Du {formatDate(program.start_date)} au {formatDate(program.end_date)}</p>
      </div>
      <div className="flex gap-2">
        <Link
          href={`/program/${program.id}`}
          className="text-sm text-primary hover:underline"
        >
          Voir le programme →
        </Link>
        {onExport && (
          <button
            onClick={() => onExport(program.id)}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Exporter Garmin
          </button>
        )}
      </div>
    </div>
  )
}
