export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          level: 'beginner' | 'intermediate' | 'advanced' | null
          weekly_km_goal: number | null
          available_days: number[] | null
          garmin_connected: boolean
          garmin_access_token: string | null
          garmin_refresh_token: string | null
          subscription_tier: 'free' | 'pro' | 'coach'
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>
      }
      programs: {
        Row: {
          id: string
          user_id: string
          title: string
          goal: string
          duration_weeks: number
          start_date: string
          end_date: string
          status: 'active' | 'paused' | 'completed' | 'archived'
          ai_metadata: Json | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<
          Database['public']['Tables']['programs']['Row'],
          'id' | 'end_date' | 'created_at' | 'updated_at'
        >
        Update: Partial<Database['public']['Tables']['programs']['Insert']>
      }
      workouts: {
        Row: {
          id: string
          program_id: string
          user_id: string
          scheduled_date: string
          week_number: number
          day_in_week: number
          type: 'easy' | 'tempo' | 'interval' | 'long_run' | 'recovery' | 'race' | null
          title: string
          description: string | null
          distance_km: number | null
          duration_minutes: number | null
          target_pace_min_km: number | null
          heart_rate_zone: number | null
          intervals: Json | null
          status: 'pending' | 'completed' | 'skipped' | 'modified'
          garmin_workout_id: string | null
          garmin_exported_at: string | null
          actual_distance_km: number | null
          actual_duration_minutes: number | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<
          Database['public']['Tables']['workouts']['Row'],
          'id' | 'created_at' | 'updated_at'
        >
        Update: Partial<Database['public']['Tables']['workouts']['Insert']>
      }
      ai_usage_logs: {
        Row: {
          id: string
          user_id: string
          action: string
          tokens_used: number | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['ai_usage_logs']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['ai_usage_logs']['Insert']>
      }
      stripe_events: {
        Row: {
          id: string
          type: string
          processed: boolean
          data: Json | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['stripe_events']['Row'], 'created_at'>
        Update: Partial<Database['public']['Tables']['stripe_events']['Insert']>
      }
    }
  }
}
