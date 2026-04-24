# RunCoach AI — Documentation Claude Code

> **SaaS de génération de programmes de course à pied avec export Garmin**
> Stack : Next.js 14 · TypeScript · Supabase · Stripe · Claude AI API · Garmin Connect API

---

## 🗺️ Vue d'ensemble du projet

RunCoach AI est une application SaaS full-stack qui permet à des coureurs de générer des programmes d'entraînement personnalisés grâce à l'IA, puis d'exporter ces programmes directement vers leur montre Garmin.

### Fonctionnalités principales

- Onboarding utilisateur (niveau, objectif, disponibilités, historique)
- Génération de programme via Claude AI (plans hebdomadaires structurés)
- Dashboard d'entraînement (calendrier, séances, progression)
- Export Garmin Connect (workouts synchronisés sur la montre)
- Abonnements SaaS via Stripe (Free / Pro / Coach)
- Authentification sécurisée via Supabase Auth

---

## 🛠️ Stack technique

| Couche | Technologie | Rôle |
|--------|------------|------|
| Frontend | Next.js 14 (App Router) | UI, routing, SSR |
| Language | TypeScript strict | Typage bout en bout |
| Styles | Tailwind CSS + shadcn/ui | Design system |
| BDD | Supabase (PostgreSQL) | Données, auth, storage |
| Auth | Supabase Auth | Sessions, OAuth Google |
| IA | Anthropic Claude API | Génération de programmes |
| Paiements | Stripe | Abonnements, webhooks |
| Export | Garmin Connect API | Sync montre |
| State | Zustand | État global client |
| Forms | React Hook Form + Zod | Validation |
| Tests | Vitest + Playwright | Unit + E2E |
| Deploy | Vercel | Hosting + Edge functions |

---

## 📁 Structure du projet

```
runcoach-ai/
├── .claude/
│   ├── agents/
│   │   ├── db-architect.md
│   │   ├── security-reviewer.md
│   │   ├── test-runner.md
│   │   └── garmin-specialist.md
│   ├── skills/
│   │   ├── SKILL.md (index)
│   │   ├── create-feature/SKILL.md
│   │   ├── fix-issue/SKILL.md
│   │   ├── write-tests/SKILL.md
│   │   └── db-migration/SKILL.md
│   ├── commands/
│   │   ├── new-api-route.md
│   │   ├── new-component.md
│   │   └── supabase-migration.md
│   └── settings.json
├── .mcp.json
├── CLAUDE.md (ce fichier)
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── callback/route.ts
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── program/
│   │   │   ├── page.tsx
│   │   │   ├── generate/page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── calendar/page.tsx
│   │   ├── garmin/page.tsx
│   │   └── settings/page.tsx
│   ├── (marketing)/
│   │   ├── page.tsx
│   │   ├── pricing/page.tsx
│   │   └── about/page.tsx
│   ├── api/
│   │   ├── ai/
│   │   │   └── generate-program/route.ts
│   │   ├── garmin/
│   │   │   ├── auth/route.ts
│   │   │   ├── export/route.ts
│   │   │   └── webhook/route.ts
│   │   ├── stripe/
│   │   │   ├── create-checkout/route.ts
│   │   │   ├── create-portal/route.ts
│   │   │   └── webhook/route.ts
│   │   └── programs/
│   │       ├── route.ts
│   │       └── [id]/route.ts
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── auth/
│   ├── dashboard/
│   ├── program/
│   │   ├── ProgramCard.tsx
│   │   ├── WeeklyCalendar.tsx
│   │   ├── WorkoutDetail.tsx
│   │   └── GenerateForm.tsx
│   ├── garmin/
│   │   ├── GarminConnect.tsx
│   │   └── ExportButton.tsx
│   └── shared/
│       ├── Navbar.tsx
│       ├── Sidebar.tsx
│       └── LoadingSpinner.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── middleware.ts
│   ├── ai/
│   │   ├── claude.ts
│   │   └── prompts/
│   │       └── generate-program.ts
│   ├── garmin/
│   │   ├── client.ts
│   │   └── workout-mapper.ts
│   ├── stripe/
│   │   ├── client.ts
│   │   └── plans.ts
│   └── utils/
│       ├── date.ts
│       └── pace.ts
├── hooks/
│   ├── useProgram.ts
│   ├── useGarmin.ts
│   └── useSubscription.ts
├── store/
│   └── useAppStore.ts
├── types/
│   ├── database.ts       # Types générés par Supabase
│   ├── program.ts
│   ├── garmin.ts
│   └── stripe.ts
├── supabase/
│   ├── migrations/
│   └── seed.sql
├── tests/
│   ├── unit/
│   └── e2e/
├── middleware.ts
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🗄️ Schéma de base de données (Supabase)

### Tables principales

```sql
-- Profils utilisateurs (extend auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  level TEXT CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  weekly_km_goal INTEGER,
  available_days INTEGER[] DEFAULT '{1,3,5}', -- Jours de la semaine (1=Lundi)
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
  goal TEXT NOT NULL, -- ex: '5k', '10k', 'semi', 'marathon', 'general_fitness'
  duration_weeks INTEGER NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE GENERATED ALWAYS AS (start_date + (duration_weeks * 7 - 1)) STORED,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paused', 'completed', 'archived')),
  ai_metadata JSONB, -- Paramètres utilisés pour la génération IA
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
  target_pace_min_km DECIMAL(4,2), -- Allure cible en min/km
  heart_rate_zone INTEGER CHECK (heart_rate_zone BETWEEN 1 AND 5),
  intervals JSONB, -- Structure pour les séances fractionnées
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'skipped', 'modified')),
  garmin_workout_id TEXT, -- ID retourné par Garmin après export
  garmin_exported_at TIMESTAMPTZ,
  actual_distance_km DECIMAL(5,2), -- Renseigné après la séance
  actual_duration_minutes INTEGER,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Logs d'utilisation IA (pour le rate limiting par plan)
CREATE TABLE ai_usage_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  action TEXT NOT NULL, -- 'generate_program', 'regenerate_week', 'adjust_workout'
  tokens_used INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Webhooks Stripe
CREATE TABLE stripe_events (
  id TEXT PRIMARY KEY, -- Stripe event ID
  type TEXT NOT NULL,
  processed BOOLEAN DEFAULT FALSE,
  data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Row Level Security (RLS)

```sql
-- Activer RLS sur toutes les tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE workouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_usage_logs ENABLE ROW LEVEL SECURITY;

-- Policies : un utilisateur ne voit que ses propres données
CREATE POLICY "Users can CRUD own profile"
  ON profiles FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can CRUD own programs"
  ON programs FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can CRUD own workouts"
  ON workouts FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can read own ai_usage_logs"
  ON ai_usage_logs FOR SELECT USING (auth.uid() = user_id);
```

---

## 🤖 Configuration IA (Claude API)

### Prompt système pour la génération de programme

```typescript
// lib/ai/prompts/generate-program.ts

export const SYSTEM_PROMPT = `
Tu es RunCoach AI, un coach en course à pied expert.
Tu génères des programmes d'entraînement structurés, progressifs et adaptés au niveau de l'utilisateur.

RÈGLES ABSOLUES :
- Respecter la règle des 10% (n'augmente jamais le volume de plus de 10% par semaine)
- Toujours inclure au moins un jour de récupération entre deux séances intenses
- Adapter l'allure cible au niveau réel du coureur
- Structurer chaque semaine avec variété (endurance, fractionné, sortie longue)
- Répondre UNIQUEMENT en JSON valide, sans texte avant ou après

FORMAT DE SORTIE :
{
  "title": "string",
  "summary": "string",
  "weeks": [
    {
      "week_number": 1,
      "theme": "string",
      "total_km": number,
      "workouts": [
        {
          "day": "Monday",
          "type": "easy|tempo|interval|long_run|recovery|race",
          "title": "string",
          "description": "string",
          "distance_km": number,
          "duration_minutes": number,
          "target_pace_min_km": number,
          "heart_rate_zone": 1-5,
          "intervals": null | { "reps": number, "distance_m": number, "rest_seconds": number }
        }
      ]
    }
  ]
}
`;
```

### Limites par plan

```typescript
// lib/ai/limits.ts
export const AI_LIMITS = {
  free: {
    programs_per_month: 1,
    weeks_max: 8,
    regenerations: 0,
  },
  pro: {
    programs_per_month: 5,
    weeks_max: 20,
    regenerations: 10,
  },
  coach: {
    programs_per_month: -1, // illimité
    weeks_max: 52,
    regenerations: -1,
  },
};
```

---

## 🏃 Intégration Garmin Connect

### Flow d'authentification OAuth

```
Utilisateur clique "Connecter Garmin"
  → Redirect vers Garmin OAuth
  → Callback /api/garmin/auth
  → Stockage tokens dans profiles (chiffré)
  → garmin_connected = true
```

### Format d'export workout

```typescript
// lib/garmin/workout-mapper.ts

export function mapWorkoutToGarmin(workout: Workout): GarminWorkout {
  return {
    workoutName: workout.title,
    sport: "RUNNING",
    estimatedDurationInSecs: workout.duration_minutes * 60,
    workoutSegments: buildSegments(workout),
  };
}

// Les séances fractionnées sont converties en steps Garmin
function buildSegments(workout: Workout): GarminSegment[] {
  if (workout.intervals) {
    return [
      { type: "WarmUp", duration: 600 }, // 10 min
      { type: "Repeat", repeatCount: workout.intervals.reps,
        steps: [
          { type: "Interval", distance: workout.intervals.distance_m },
          { type: "Recovery", duration: workout.intervals.rest_seconds },
        ]},
      { type: "CoolDown", duration: 600 },
    ];
  }
  return [{ type: "Run", distance: workout.distance_km * 1000 }];
}
```

---

## 💳 Plans Stripe

```typescript
// lib/stripe/plans.ts

export const PLANS = {
  free: {
    name: "Free",
    price: 0,
    stripe_price_id: null,
    features: ["1 programme/mois", "8 semaines max", "Export Garmin limité"],
  },
  pro: {
    name: "Pro",
    price: 9.99,
    stripe_price_id: process.env.STRIPE_PRICE_PRO,
    features: ["5 programmes/mois", "20 semaines max", "Export Garmin illimité", "Ajustements IA"],
  },
  coach: {
    name: "Coach",
    price: 24.99,
    stripe_price_id: process.env.STRIPE_PRICE_COACH,
    features: ["Programmes illimités", "52 semaines", "Tout débridé", "Support prioritaire"],
  },
} as const;
```

---

## ⚙️ Variables d'environnement

```env
# .env.local

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Anthropic
ANTHROPIC_API_KEY=sk-ant-...

# Garmin Connect API
GARMIN_CONSUMER_KEY=...
GARMIN_CONSUMER_SECRET=...
GARMIN_REDIRECT_URI=http://localhost:3000/api/garmin/auth

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_PRO=price_...
STRIPE_PRICE_COACH=price_...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 🤖 Sub-agents Claude Code

### `.claude/agents/db-architect.md`

```markdown
---
name: db-architect
description: Expert Supabase/PostgreSQL. Invoque-moi pour toute migration de
  base de données, modification de schéma, création de policies RLS, ou
  optimisation de requêtes. Utilise-moi AVANT d'écrire du code qui touche la BDD.
tools: Read, Write, Edit, Bash, Grep
model: sonnet
---

Tu es un expert Supabase et PostgreSQL spécialisé dans les applications SaaS.

AVANT chaque migration :
1. Lire tous les fichiers dans supabase/migrations/
2. Vérifier les policies RLS existantes
3. Analyser les foreign keys et les cascades
4. Vérifier la compatibilité avec les types TypeScript dans types/database.ts

RÈGLES :
- Toujours écrire les migrations dans supabase/migrations/ avec timestamp préfixe
- Toujours mettre à jour types/database.ts après une migration
- Toujours inclure un rollback (migration DOWN)
- Jamais supprimer une colonne sans vérifier les usages dans le code
- Toujours activer RLS sur les nouvelles tables
- Nommer les policies de façon explicite
```

### `.claude/agents/security-reviewer.md`

```markdown
---
name: security-reviewer
description: Revue de sécurité. Invoque-moi avant chaque commit touchant
  l'authentification, les paiements Stripe, les tokens Garmin, ou les API routes.
  Vérifie les injections, les fuites de données, et les mauvaises configurations.
tools: Read, Grep, Glob
model: sonnet
---

Tu es un expert en sécurité web spécialisé Next.js/Supabase/Stripe.

Analyse systématiquement :
- Les API routes : validation des inputs (Zod), vérification auth, rate limiting
- Les tokens Garmin : jamais loggés, toujours chiffrés en BDD
- Les webhooks Stripe : vérification de signature obligatoire
- Les variables d'env : jamais exposées côté client (pas de NEXT_PUBLIC_ pour les secrets)
- Les policies RLS Supabase : vérifier que les données utilisateur sont isolées
- Les CORS et headers de sécurité dans next.config.js

Retourne une liste priorisée : CRITIQUE / IMPORTANT / MINEUR
```

### `.claude/agents/test-runner.md`

```markdown
---
name: test-runner
description: Expert en tests. Invoque-moi pour écrire des tests unitaires (Vitest)
  ou E2E (Playwright) pour une feature. Donne-moi le composant ou la route à tester.
tools: Read, Write, Edit, Bash
model: haiku
---

Tu es un expert en tests pour applications Next.js.

Pour chaque feature testée :
1. Tests unitaires avec Vitest pour la logique métier (lib/, hooks/, utils/)
2. Tests d'intégration pour les API routes (mock Supabase + Stripe)
3. Tests E2E Playwright pour les flows critiques (inscription, génération programme, export)

FLOWS CRITIQUES À TOUJOURS TESTER :
- Onboarding complet utilisateur
- Génération d'un programme IA
- Export d'une séance vers Garmin
- Souscription Stripe (checkout → webhook → mise à jour profil)
```

### `.claude/agents/garmin-specialist.md`

```markdown
---
name: garmin-specialist
description: Expert Garmin Connect API. Invoque-moi pour tout ce qui concerne
  l'authentification OAuth Garmin, le format des workouts, l'export, ou les webhooks.
tools: Read, Write, Edit, Bash, Grep
model: sonnet
---

Tu es un expert de l'API Garmin Connect.

Contexte technique :
- Garmin utilise OAuth 1.0a (pas OAuth 2.0)
- Les workouts doivent respecter le format Garmin FIT Protocol
- L'export crée un workout dans Garmin Calendar
- Les types de steps : WarmUp, Interval, Recovery, CoolDown, Rest, Repeat

Fichiers de référence :
- lib/garmin/client.ts : client OAuth
- lib/garmin/workout-mapper.ts : mapping séances → format Garmin
- app/api/garmin/ : routes API

Toujours valider le JSON de workout avant l'envoi à l'API.
```

---

## 📚 Skills Claude Code

### `.claude/skills/create-feature/SKILL.md`

```markdown
---
name: create-feature
description: Crée une nouvelle feature complète (page, composants, API route,
  types, hook). Utilise-moi quand on commence une nouvelle fonctionnalité.
---

Pour créer une feature complète dans RunCoach AI :

1. TYPES D'ABORD : créer/modifier les types dans types/
2. API ROUTE : créer la route dans app/api/ avec validation Zod
3. SUPABASE : créer les fonctions dans lib/supabase/
4. HOOK : créer le custom hook dans hooks/
5. COMPOSANTS : créer les composants dans components/
6. PAGE : créer ou modifier la page dans app/
7. TESTS : demander au sub-agent test-runner d'écrire les tests
8. SÉCURITÉ : demander au sub-agent security-reviewer de valider

Conventions :
- Toujours valider les inputs avec Zod dans les API routes
- Toujours vérifier l'auth avec supabase.auth.getUser()
- Utiliser les composants shadcn/ui en priorité
- Nommer les fichiers en PascalCase pour les composants, camelCase pour le reste
```

### `.claude/skills/db-migration/SKILL.md`

```markdown
---
name: db-migration
description: Crée une migration Supabase. Utilise-moi quand il faut modifier
  le schéma de base de données.
disable-model-invocation: true
---

Workflow de migration Supabase :

1. Déléguer au sub-agent db-architect pour l'analyse
2. Créer le fichier : supabase/migrations/YYYYMMDDHHMMSS_description.sql
3. Écrire la migration UP (modifications)
4. Écrire la migration DOWN (rollback, en commentaire)
5. Mettre à jour types/database.ts
6. Tester localement : supabase db push
7. Documenter les changements dans ce fichier

Toujours vérifier : aucun breaking change sans migration de données.
```

### `.claude/skills/fix-issue/SKILL.md`

```markdown
---
name: fix-issue
description: Corrige un bug ou une issue GitHub de façon complète.
disable-model-invocation: true
---

Fix complet d'une issue : $ARGUMENTS

1. Comprendre le problème (lire les logs, reproduire)
2. Identifier les fichiers impactés
3. Corriger le bug
4. Écrire un test de non-régression
5. Vérifier avec le security-reviewer si la correction touche auth/paiements
6. Commit avec message : "fix: [description courte] (#numéro)"
7. Ouvrir une PR avec description du problème et de la solution
```

---

## 🪝 Hooks Claude Code

### `.claude/settings.json`

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "npx tsc --noEmit --skipLibCheck 2>&1 | head -20"
          }
        ]
      }
    ],
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "echo 'Commande bash détectée — vérifier avant exécution'"
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "npx eslint . --ext .ts,.tsx --max-warnings 0 2>&1 | tail -5"
          }
        ]
      }
    ]
  },
  "permissions": {
    "allow": [
      "Bash(npm run *)",
      "Bash(npx *)",
      "Bash(supabase *)",
      "Bash(git *)"
    ],
    "deny": [
      "Bash(rm -rf *)",
      "Bash(curl * | bash *)"
    ]
  }
}
```

---

## 🔌 Serveurs MCP

### `.mcp.json`

```json
{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": ["-y", "@supabase/mcp-server-supabase@latest"],
      "env": {
        "SUPABASE_URL": "${NEXT_PUBLIC_SUPABASE_URL}",
        "SUPABASE_SERVICE_ROLE_KEY": "${SUPABASE_SERVICE_ROLE_KEY}"
      }
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "${GITHUB_TOKEN}"
      }
    },
    "playwright": {
      "command": "npx",
      "args": ["-y", "@anthropic-ai/mcp-playwright"]
    }
  }
}
```

---

## 📋 Conventions de code

### Conventions générales

```
- TypeScript strict : pas de `any`, pas de `as unknown`
- Imports absolus depuis @ (configuré dans tsconfig)
- Functional components uniquement (pas de class components)
- Async/await (jamais .then())
- Named exports (pas de default export sauf pour les pages Next.js)
- Commentaires en français pour la logique métier, anglais pour le code
```

### Structure d'une API route

```typescript
// app/api/programs/route.ts — Pattern à respecter

import { createServerClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const CreateProgramSchema = z.object({
  goal: z.enum(['5k', '10k', 'semi', 'marathon', 'general_fitness']),
  duration_weeks: z.number().min(4).max(52),
  start_date: z.string().datetime(),
})

export async function POST(request: NextRequest) {
  // 1. Auth check
  const supabase = createServerClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // 2. Validation input
  const body = await request.json()
  const parsed = CreateProgramSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  // 3. Logique métier
  // ...

  // 4. Réponse
  return NextResponse.json({ data: result }, { status: 201 })
}
```

### Structure d'un composant

```typescript
// components/program/ProgramCard.tsx — Pattern à respecter

import { type FC } from 'react'
import { type Program } from '@/types/program'

interface ProgramCardProps {
  program: Program
  onExport?: (id: string) => void
}

export const ProgramCard: FC<ProgramCardProps> = ({ program, onExport }) => {
  return (
    // JSX ici
  )
}
```

---

## 🚀 Commandes de développement

```bash
# Installation
npm install

# Développement
npm run dev              # Next.js sur localhost:3000
supabase start           # Supabase local (Docker)
supabase db push         # Appliquer les migrations
supabase gen types       # Regénérer les types TypeScript

# Tests
npm run test             # Tests unitaires (Vitest)
npm run test:e2e         # Tests E2E (Playwright)
npm run test:coverage    # Coverage

# Qualité
npm run lint             # ESLint
npm run typecheck        # TypeScript check
npm run format           # Prettier

# Build
npm run build            # Build production
npm run start            # Démarrer en production
```

---

## 📍 Règles de routing (Sub-agent Dispatch)

À inclure dans CLAUDE.md pour que Claude prenne les bonnes décisions de délégation :

```
## Sub-Agent Routing Rules

**Parallel dispatch** (conditions TOUTES remplies) :
- 3+ tâches indépendantes (ex: tests + docs + review)
- Pas de fichiers partagés entre les tâches
- Résultats non dépendants les uns des autres

**Sequential dispatch** (UNE condition suffit) :
- Dépendances entre tâches (migration BDD → mise à jour types → code)
- Fichiers partagés (risque de conflit)
- Scope flou nécessitant exploration d'abord

**Toujours utiliser db-architect pour** :
- Toute modification du schéma Supabase
- Création ou modification de policies RLS
- Optimisation de requêtes

**Toujours utiliser security-reviewer avant** :
- Commit touchant auth, paiements, ou tokens Garmin
- Nouvelle API route exposée publiquement
- Modification des middlewares
```

---

## 🗺️ Roadmap de développement

### Phase 1 — MVP (Semaines 1-4)

- [ ] Setup projet (Next.js, Supabase, TypeScript, Tailwind)
- [ ] Authentification (Supabase Auth, OAuth Google)
- [ ] Onboarding utilisateur (formulaire niveau/objectif)
- [ ] Génération de programme IA (Claude API)
- [ ] Dashboard avec calendrier des séances
- [ ] Export simple vers Garmin

### Phase 2 — SaaS (Semaines 5-8)

- [ ] Intégration Stripe (checkout, webhooks, portail)
- [ ] Plans Free/Pro/Coach avec limites
- [ ] Ajustement IA des séances (blessure, météo, fatigue)
- [ ] Historique et statistiques de progression

### Phase 3 — Growth (Semaines 9-12)

- [ ] Sync automatique Garmin (récupérer les données post-course)
- [ ] Notifications et rappels (email, push)
- [ ] Mode Coach (gérer plusieurs athlètes)
- [ ] Application mobile (React Native ou PWA)

---

## 💬 Exemples de prompts optimisés pour Claude Code

### Démarrer le projet

```
En utilisant Plan Mode, crée la structure complète du projet RunCoach AI
décrite dans ce CLAUDE.md. Commence par :
1. Initialiser Next.js 14 avec TypeScript, Tailwind et shadcn/ui
2. Configurer Supabase (client, server, middleware)
3. Créer les migrations SQL des tables principales
4. Configurer les variables d'environnement

Utilise le sub-agent db-architect pour les migrations.
Ne génère pas de code UI pour l'instant.
```

### Générer une feature complète

```
Utilise la skill create-feature pour créer la feature de génération de programme IA.
La feature doit :
- Permettre à l'utilisateur de choisir son objectif et durée
- Appeler /api/ai/generate-program (Claude API)
- Sauvegarder le programme et les séances en base
- Afficher un loader pendant la génération
- Rediriger vers le dashboard après

Utilise le sub-agent security-reviewer sur la route API avant de terminer.
```

### Créer une migration

```
Utilise la skill db-migration pour ajouter une table `race_results` permettant
aux utilisateurs d'enregistrer leurs résultats de course officielle.
Champs nécessaires : date, distance, finish_time, event_name, bib_number.
Inclure les policies RLS et mettre à jour les types TypeScript.
```

### Debug et fix

```
/fix-issue 42

Le bug est : l'export Garmin échoue silencieusement quand le token est expiré.
L'utilisateur voit "Export réussi" mais rien n'apparaît sur sa montre.
Corriger en ajoutant une gestion du refresh token et un message d'erreur approprié.
```

### Review de sécurité

```
Avant de merger la branche feature/stripe-integration, demande au
sub-agent security-reviewer d'analyser :
- app/api/stripe/webhook/route.ts
- app/api/stripe/create-checkout/route.ts
- lib/stripe/client.ts

Focus sur : vérification de signature webhook, protection des clés API,
et gestion des erreurs qui ne doivent pas exposer d'infos sensibles.
```

---

*Documentation générée pour RunCoach AI — À maintenir à jour à chaque évolution majeure du projet.*
