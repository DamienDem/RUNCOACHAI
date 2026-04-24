import { Metadata } from 'next'
import { PLANS } from '@/lib/stripe/plans'

export const metadata: Metadata = { title: 'Tarifs — RunCoach AI' }

export default function PricingPage() {
  return (
    <main className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">Tarifs simples et transparents</h1>
        <p className="text-center text-muted-foreground mb-12">
          Choisissez le plan adapté à votre niveau
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(PLANS).map(([key, plan]) => (
            <div key={key} className="border rounded-xl p-6 space-y-4">
              <h2 className="text-2xl font-bold">{plan.name}</h2>
              <p className="text-3xl font-bold">
                {plan.price === 0 ? 'Gratuit' : `${plan.price}€/mois`}
              </p>
              <ul className="space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="text-sm text-muted-foreground">
                    ✓ {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
