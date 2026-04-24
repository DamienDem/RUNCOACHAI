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
