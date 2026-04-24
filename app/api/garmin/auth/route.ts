import { createServerClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const oauthToken = searchParams.get('oauth_token')
  const oauthVerifier = searchParams.get('oauth_verifier')

  if (!oauthToken || !oauthVerifier) {
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/garmin?error=missing_params`)
  }

  const supabase = createServerClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/login`)
  }

  // TODO: Échanger le token temporaire contre un access token Garmin OAuth 1.0a
  // garminClient.getAccessToken(oauthToken, oauthVerifier)

  return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/garmin?success=connected`)
}
