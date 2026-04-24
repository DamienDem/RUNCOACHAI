'use client'

import { type FC, useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export const GarminConnect: FC = () => {
  const [connected, setConnected] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkConnection = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from('profiles')
        .select('garmin_connected')
        .single()
      setConnected(data?.garmin_connected ?? false)
      setLoading(false)
    }
    checkConnection()
  }, [])

  const handleConnect = () => {
    const params = new URLSearchParams({
      oauth_callback: `${process.env.NEXT_PUBLIC_APP_URL}/api/garmin/auth`,
    })
    window.location.href = `https://connectapi.garmin.com/oauth-service/oauth/request_token?${params}`
  }

  const handleDisconnect = async () => {
    const supabase = createClient()
    await supabase
      .from('profiles')
      .update({ garmin_connected: false, garmin_access_token: null, garmin_refresh_token: null })
    setConnected(false)
  }

  if (loading) return <div className="text-muted-foreground">Chargement...</div>

  return (
    <div className="border rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">Garmin Connect</h3>
          <p className="text-sm text-muted-foreground">
            {connected ? 'Connecté — vos séances seront synchronisées' : 'Non connecté'}
          </p>
        </div>
        <div className={`h-3 w-3 rounded-full ${connected ? 'bg-green-500' : 'bg-gray-300'}`} />
      </div>

      {connected ? (
        <button
          onClick={handleDisconnect}
          className="px-4 py-2 border border-destructive text-destructive rounded-md text-sm hover:bg-destructive/10"
        >
          Déconnecter Garmin
        </button>
      ) : (
        <button
          onClick={handleConnect}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm"
        >
          Connecter ma montre Garmin
        </button>
      )}
    </div>
  )
}
