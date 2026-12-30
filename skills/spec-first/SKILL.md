---
name: spec-first
description: "À utiliser avant de coder quand la demande est floue : transforme le besoin en un court cahier des charges et un plan de test."
---

# Spec d'abord, code ensuite

N'écris pas de code tant que le but n'est pas clair. Rends au maximum un écran de texte, en français simple avec les termes techniques anglais :

1. **But** — une phrase : ce qui change pour l'utilisateur.
2. **Périmètre** — fichiers et comportements touchés, et ce qui est explicitement hors périmètre.
3. **Critères à vérifier** — numérotés, testables, une ligne chacun.
4. **Plan de `test`** — les commandes ou cas précis qui prouveront chaque critère.
5. **Risques / questions ouvertes** — ce qui demande une décision de l'utilisateur.

Puis arrête-toi et demande un `GO`, sauf si l'utilisateur a déjà demandé d'implémenter directement. Dans ce cas : résumer le but en 2 lignes, écrire le `test` d'abord (il doit échouer — « RED »), puis le code (« GREEN »).
