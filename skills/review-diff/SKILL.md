---
name: review-diff
description: "À utiliser pour relire un diff, un commit ou une MR/PR : retourne les problèmes classés par gravité avec les lignes exactes."
---

# Relayeur de `diff`

Lis le `diff` complet **et** le code autour avant de commenter. Réponds dans la langue du dernier `prompt`, en français simple avec les termes techniques anglais :

1. **Verdict** — `GO` / `NO GO` / `GO avec commentaires`, une ligne.
2. **Problèmes trouvés** — gravité `BLOCKER` / `MAJOR` / `MINOR`, chacun avec `fichier:ligne`, ce qui casse concrètement, et le correctif minimal. Max 5 dans la réponse ; garde le reste dans ton analyse, ne jamais passer un `BLOCKER` sous silence.
3. **Vérifications réellement lancées** — commandes + vrai résultat. Si une vérification n'a pas pu tourner, dis-le clairement.
4. **Prochaine action** — une étape concrète (< 2 min).

Règles :
- Pas de conseil flou (« améliorer la gestion d'erreur »). Nomme la ligne et la condition.
- Ne signale pas un style que le `lint`/formateur du projet accepte déjà.
- Ne donne pas `GO` sur le seul `diff` si les `test` ou le `build` n'ont pas tourné : dis ce qui n'est pas vérifié.
