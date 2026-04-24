export const PLANS = {
  free: {
    name: 'Free',
    price: 0,
    stripe_price_id: null,
    features: ['1 programme/mois', '8 semaines max', 'Export Garmin limité'],
  },
  pro: {
    name: 'Pro',
    price: 9.99,
    stripe_price_id: process.env.STRIPE_PRICE_PRO,
    features: ['5 programmes/mois', '20 semaines max', 'Export Garmin illimité', 'Ajustements IA'],
  },
  coach: {
    name: 'Coach',
    price: 24.99,
    stripe_price_id: process.env.STRIPE_PRICE_COACH,
    features: ['Programmes illimités', '52 semaines', 'Tout débridé', 'Support prioritaire'],
  },
} as const
