'use client'

import { useState } from 'react'
import { type SubscriptionTier } from '@/types/stripe'

export function useSubscription() {
  const [loading, setLoading] = useState(false)

  async function createCheckout(tier: Exclude<SubscriptionTier, 'free'>): Promise<void> {
    setLoading(true)
    try {
      const response = await fetch('/api/stripe/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier }),
      })
      const data = await response.json() as { url?: string }
      if (data.url) window.location.href = data.url
    } finally {
      setLoading(false)
    }
  }

  async function openPortal(): Promise<void> {
    setLoading(true)
    try {
      const response = await fetch('/api/stripe/create-portal', { method: 'POST' })
      const data = await response.json() as { url?: string }
      if (data.url) window.location.href = data.url
    } finally {
      setLoading(false)
    }
  }

  return { createCheckout, openPortal, loading }
}
