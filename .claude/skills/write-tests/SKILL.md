---
name: write-tests
description: Écrit les tests unitaires Vitest et E2E Playwright pour une feature.
  Donne le nom du fichier ou composant à tester.
---

Écriture de tests pour : $ARGUMENTS

1. Déléguer au sub-agent test-runner
2. Tests unitaires (tests/unit/) :
   - Logique métier dans lib/ et hooks/
   - Mock Supabase et API externes
3. Tests E2E (tests/e2e/) :
   - Flows critiques avec Playwright
   - Tester les cas d'erreur et les cas limites

Toujours vérifier la couverture des cas d'erreur (auth échouée, rate limit, etc.)
