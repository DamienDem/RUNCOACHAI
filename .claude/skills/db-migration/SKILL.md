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
