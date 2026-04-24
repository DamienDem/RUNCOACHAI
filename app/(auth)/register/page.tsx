import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Inscription — RunCoach AI' }

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md space-y-8 p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Créer un compte</h1>
          <p className="mt-2 text-muted-foreground">Commencez votre programme personnalisé</p>
        </div>
        <div className="space-y-4">
          <p className="text-center text-sm text-muted-foreground">
            Déjà un compte ?{' '}
            <Link href="/login" className="text-primary hover:underline">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
