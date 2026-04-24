-- Migration UP : Schéma initial RunCoach AI

-- Profils utilisateurs (extend auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  level TEXT CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  weekly_km_goal INTEGER,
  available_days INTEGER[] DEFAULT '{1,3,5}',
  garmin_connected BOOLEAN DEFAULT FALSE,
  garmin_access_token TEXT,
  garmin_refresh_token TEXT,
  subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'pro', 'coach')),
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Programmes d'entraînement
CREATE TABLE programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  goal TEXT NOT NULL,
  duration_weeks INTEGER NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE GENERATED ALWAYS AS (start_date + (duration_weeks * 7 - 1)) STORED,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paused', 'completed', 'archived')),
  ai_metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Séances d'entraînement
CREATE TABLE workouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  program_id UUID NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  scheduled_date DATE NOT NULL,
  week_number INTEGER NOT NULL,
  day_in_week INTEGER NOT NULL,
  type TEXT CHECK (type IN ('easy', 'tempo', 'interval', 'long_run', 'recovery', 'race')),
  title TEXT NOT NULL,
  description TEXT,
  distance_km DECIMAL(5,2),
  duration_minutes INTEGER,
  target_pace_min_km DECIMAL(4,2),
  heart_rate_zone INTEGER CHECK (heart_rate_zone BETWEEN 1 AND 5),
  intervals JSONB,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'skipped', 'modified')),
  garmin_workout_id TEXT,
  garmin_exported_at TIMESTAMPTZ,
  actual_distance_km DECIMAL(5,2),
  actual_duration_minutes INTEGER,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Logs d'utilisation IA
CREATE TABLE ai_usage_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  tokens_used INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Événements Stripe
CREATE TABLE stripe_events (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  processed BOOLEAN DEFAULT FALSE,
  data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE workouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_usage_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can CRUD own profile"
  ON profiles FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can CRUD own programs"
  ON programs FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can CRUD own workouts"
  ON workouts FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can read own ai_usage_logs"
  ON ai_usage_logs FOR SELECT USING (auth.uid() = user_id);

-- Trigger pour updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER programs_updated_at BEFORE UPDATE ON programs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER workouts_updated_at BEFORE UPDATE ON workouts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Trigger pour créer le profil à l'inscription
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Migration DOWN (rollback) :
-- DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
-- DROP FUNCTION IF EXISTS handle_new_user();
-- DROP TRIGGER IF EXISTS workouts_updated_at ON workouts;
-- DROP TRIGGER IF EXISTS programs_updated_at ON programs;
-- DROP TRIGGER IF EXISTS profiles_updated_at ON profiles;
-- DROP FUNCTION IF EXISTS update_updated_at();
-- DROP TABLE IF EXISTS stripe_events;
-- DROP TABLE IF EXISTS ai_usage_logs;
-- DROP TABLE IF EXISTS workouts;
-- DROP TABLE IF EXISTS programs;
-- DROP TABLE IF EXISTS profiles;
