# Créer une migration Supabase

Utilise la skill db-migration pour créer la migration : $ARGUMENTS

Workflow :
1. Générer le timestamp : `date +%Y%m%d%H%M%S`
2. Créer `supabase/migrations/{timestamp}_{nom}.sql`
3. Écrire UP (modifications) et DOWN (rollback en commentaire)
4. Mettre à jour `types/database.ts`
5. Appliquer : `supabase db push`
