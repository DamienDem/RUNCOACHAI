import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  // Garmin envoie des notifications de complétion de séance
  const body = await request.json()
  console.log('Garmin webhook received:', body)
  return NextResponse.json({ received: true })
}
