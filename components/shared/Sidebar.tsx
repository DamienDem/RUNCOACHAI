import { type FC } from 'react'
import Link from 'next/link'

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/program', label: 'Programmes' },
  { href: '/calendar', label: 'Calendrier' },
  { href: '/garmin', label: 'Garmin' },
  { href: '/settings', label: 'Paramètres' },
]

export const Sidebar: FC = () => {
  return (
    <aside className="w-64 border-r border-border flex flex-col">
      <div className="p-6">
        <Link href="/dashboard" className="text-xl font-bold">
          RunCoach AI
        </Link>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center px-3 py-2 rounded-md text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
