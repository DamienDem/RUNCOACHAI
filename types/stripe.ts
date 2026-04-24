export type SubscriptionTier = 'free' | 'pro' | 'coach'

export interface Plan {
  name: string
  price: number
  stripe_price_id: string | null | undefined
  features: readonly string[]
}

export interface StripeCheckoutParams {
  tier: Exclude<SubscriptionTier, 'free'>
}
