# Créer une nouvelle route API

Crée une route API Next.js dans `app/api/$ARGUMENTS/route.ts` en respectant le pattern du projet :

1. Import `createServerClient` de `@/lib/supabase/server`
2. Vérification auth en premier (retourner 401 si non authentifié)
3. Validation des inputs avec un schéma Zod
4. Logique métier
5. Réponse JSON typée

Référence : voir `app/api/programs/route.ts` pour le pattern complet.
