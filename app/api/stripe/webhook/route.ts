import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe/client'
import { createClient } from '@supabase/supabase-js'
import Stripe from 'stripe'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
  }

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  // Idempotence : vérifier si l'événement a déjà été traité
  const { data: existing } = await supabaseAdmin
    .from('stripe_events')
    .select('id')
    .eq('id', event.id)
    .single()

  if (existing) return NextResponse.json({ received: true })

  await supabaseAdmin.from('stripe_events').insert({
    id: event.id,
    type: event.type,
    data: event.data,
    processed: false,
  })

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.CheckoutSession
    const userId = session.metadata?.user_id
    const tier = session.metadata?.tier

    if (userId && tier) {
      await supabaseAdmin
        .from('profiles')
        .update({
          subscription_tier: tier,
          stripe_customer_id: session.customer as string,
          stripe_subscription_id: session.subscription as string,
        })
        .eq('id', userId)
    }
  }

  if (event.type === 'customer.subscription.deleted') {
    const subscription = event.data.object as Stripe.Subscription
    await supabaseAdmin
      .from('profiles')
      .update({ subscription_tier: 'free', stripe_subscription_id: null })
      .eq('stripe_customer_id', subscription.customer as string)
  }

  await supabaseAdmin
    .from('stripe_events')
    .update({ processed: true })
    .eq('id', event.id)

  return NextResponse.json({ received: true })
}
