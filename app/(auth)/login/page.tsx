import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Connexion — RunCoach AI' }

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md space-y-8 p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Connexion</h1>
          <p className="mt-2 text-muted-foreground">Accédez à votre coach IA</p>
        </div>
        <div className="space-y-4">
          <p className="text-center text-sm text-muted-foreground">
            Pas encore de compte ?{' '}
            <Link href="/register" className="text-primary hover:underline">
              S&apos;inscrire
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
