---
name: review-diff
description: "À utiliser pour relire un diff, un commit ou une MR/PR : verdict ancré au SHA, deux axes séparés Standards et Spec, avec les lignes exactes."
---

# Relayeur de `diff` (ancré au `SHA`)

Lis le `diff` complet **et** le code autour avant de commenter. Relis `git rev-parse HEAD` : ton verdict ne vaut que pour ce `SHA`, et tout `push` l'annule. Réponds dans la langue du dernier `prompt`.

1. **Verdict** — `GO` / `NO GO` / `GO avec commentaires` au `SHA <court>`, une ligne.
2. **Axe 1 — Standards** : `lint`, formatage, conventions du projet, longueur de fichier/fonction, complexité (ex. Sonar). Ne jamais mélanger avec l'axe 2.
3. **Axe 2 — Spec / preuve** : le code fait-il ce que la spec/proto annonce ? Chaque affirmation de la description est-elle tenue par un `test` qui rougit si on retire la garde ? Valeur attendue (source + version du proto) vs valeur mesurée, 0 écart non déclaré, 0 fil `Bloquant`/`Important` ouvert.
4. **Problèmes** — gravité `BLOCKER` / `MAJOR` / `MINOR`, chacun avec `fichier:ligne`, ce qui casse concrètement, et le correctif minimal. Max 5 dans la réponse ; ne jamais passer un `BLOCKER` sous silence.
5. **Vérifications réellement lancées** — commandes + vrai résultat. Si une vérification n'a pas tourné, dis-le et écris « non vérifié ».
6. **Prochaine action** — une étape concrète (< 2 min).

Règles : pas de conseil flou (« améliorer la gestion d'erreur »), nomme la ligne et la condition ; ne signale pas un style accepté par le formateur du projet ; une donnée absente ne donne jamais `GO`.
