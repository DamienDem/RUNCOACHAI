-- Données de test pour le développement local
-- Exécuter après la migration initiale

-- Utilisateur de test (créé via Supabase Auth en local)
-- Le trigger handle_new_user crée automatiquement le profil

-- Mise à jour du profil de test
-- UPDATE profiles SET
--   full_name = 'Coureur Test',
--   level = 'intermediate',
--   weekly_km_goal = 40,
--   available_days = '{1,3,5,6}',
--   subscription_tier = 'pro'
-- WHERE email = 'test@runcoach.ai';
