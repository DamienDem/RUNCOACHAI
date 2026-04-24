import { type FC } from 'react'
import { createServerClient } from '@/lib/supabase/server'

export const Navbar: FC = async () => {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <header className="h-16 border-b border-border flex items-center justify-between px-6">
      <div className="text-sm text-muted-foreground">RunCoach AI</div>
      <div className="text-sm text-muted-foreground">{user?.email}</div>
    </header>
  )
}
