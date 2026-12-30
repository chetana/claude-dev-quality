---
name: quality-gate
description: "À utiliser avant de déclarer une tâche finie ou de demander un GO de merge : lance les vérifications et rend un seul verdict GO / NO GO."
---

# Porte de qualité

Lance chaque vérification applicable et montre son **vrai** résultat. Ne déduis jamais un succès. Réponds dans la langue du dernier `prompt`.

1. **Relecture du `diff`** — `git status --short`, `git diff --stat`, `git diff` ligne par ligne. Signale les fichiers involontaires et ce qui déborde du périmètre.
2. **Vérifications automatiques** — `test`, `lint`, `typecheck`, formateur du projet. Écris chaque commande et son code de sortie / résultat. Si une dépendance manque ou une commande échoue → `NO GO` avec l'erreur exacte.
3. **Secrets** — parcours le `diff` : token, mot de passe, clé privée, contenu de `.env`. Rien de secret dans le code, les logs ou le chat.
4. **Preuve que ça marche** — pour un changement d'écran, une preuve que l'écran a vraiment été exercé ; pour un comportement, un `test` qui échoue sans le correctif (mutation) ou une preuve équivalente. Pas de preuve → `NO GO`, et nommer ce qui manque.
5. **Déploiement / effets externes** — `merge`, déploiement, message externe, suppression, dépense : exiger un `GO` explicite de l'utilisateur avant.

Sortie :
- `GO` ou `NO GO` en première ligne, avec l'unique motif bloquant si `NO GO`.
- La liste des vérifications réellement lancées avec leur vrai résultat.
- Une seule prochaine action concrète (< 2 min).
