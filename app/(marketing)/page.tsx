import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <section className="flex flex-col items-center justify-center min-h-screen text-center px-4">
        <h1 className="text-5xl font-bold mb-6">RunCoach AI</h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
          Générez des programmes d&apos;entraînement personnalisés grâce à l&apos;IA et exportez-les
          directement sur votre montre Garmin.
        </p>
        <div className="flex gap-4">
          <Link
            href="/register"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium"
          >
            Commencer gratuitement
          </Link>
          <Link
            href="/pricing"
            className="px-8 py-3 border border-border rounded-lg font-medium hover:bg-accent"
          >
            Voir les tarifs
          </Link>
        </div>
      </section>
    </main>
  )
}
