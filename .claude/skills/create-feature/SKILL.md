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
