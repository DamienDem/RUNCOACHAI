import { NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Les routes publiques ne nécessitent pas d'auth
  const publicRoutes = ['/', '/pricing', '/about', '/login', '/register', '/api/garmin/webhook', '/api/stripe/webhook']
  if (publicRoutes.some((route) => pathname === route || pathname.startsWith('/api/garmin/webhook') || pathname.startsWith('/api/stripe/webhook'))) {
    return NextResponse.next()
  }

  return await updateSession(request)
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
