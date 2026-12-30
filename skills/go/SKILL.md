---
name: go
description: "À utiliser avant tout push ou création de MR (et quand l'utilisateur dit « go ») : porte qualité complète, preuve par mutation, fils de review, i18n, puis preuve signée au SHA."
---

# /go — la porte complète avant `push` / `MR`

C'est la seule commande à retenir avant de livrer. **Ne jamais écrire la preuve si un point bloque.** Réponds dans la langue du dernier `prompt`.

## 1. Relecture du `diff` et du `SHA`
- `git status --short`, `git diff --stat`, `git diff origin/main...HEAD` (deux points, pour ne pas inclure les commits d'autrui), `git rev-parse HEAD`.
- Signaler fichiers involontaires, secrets, et tout ce qui déborde du périmètre.

## 2. Vérifications réelles (pas de succès déduit)
- Si `just` et `justfile` existent : lancer `just pre-mr` (djust-sales : `arch:layout`, `lint-sql`, `vitest`, `ruff`/`mypy`, Quality Gate Sonar). Sinon lancer les `test`, `lint`, `typecheck` du projet.
- Écrire **chaque commande et son vrai résultat / code de sortie**. Une commande absente ou rouge = `NO GO` avec l'erreur exacte. Une donnée absente ne vaut jamais « PASSE ».

## 3. Matrice de preuve (tests qui rougissent)
Pour chaque comportement ou garde ajoutée, produire un tableau :

`| Comportement | Mutation testée (ligne retirée/changée) | Résultat attendu | Résultat réel |`

Règle : retirer la garde doit faire échouer au moins un `test`. Si les tests restent verts → `NO GO`, nommer la ligne non tenue. Si le projet n'a pas de suite de tests, le dire explicitement et demander un `GO` humain avant de signer.

## 4. Fils de review et i18n (djust-sales)
- Si une `MR` existe : `0` fil `Bloquant`/`Important` non résolu au `SHA` jugé (`glab mr view <iid> --json` / notes). Tout `push` annule un verdict précédent.
- Si le `diff` touche de l'UI ou de l'i18n : espace insécable avant `: ; ? !`, casse exacte `DJUST`, cohérence `fr`/`en`, et pour toute mesure visuelle la **source + version du proto** avec valeur attendue vs valeur mesurée. Un écart non déclaré = `NO GO`.

## 5. Verdict et preuve liée au `SHA`
- Afficher `GO` ou `NO GO` en première ligne, avec l'unique motif bloquant si `NO GO`, puis la liste des vérifications réellement lancées, puis **une** prochaine action (< 2 min).
- **Uniquement si `GO`** : écrire `.git/dev-quality-go.json` (dans `.git/`, donc invisible pour `git status`) :

```json
{"result": "GO", "sha": "<git rev-parse HEAD>", "checks": ["..."], "at": "<ISO>"}
```

Le hook `PreToolUse` refuse `git push` et `glab mr create|update` tant que ce fichier n'existe pas ou que son `sha` ne vaut pas le `HEAD` courant. Le `GO` ne vaut que pour ce `SHA`, sans extension de périmètre.

## 6. Actions irréversibles
`merge`, déploiement `preprod`/`prod`, message externe, suppression ou dépense exigent toujours un `GO` explicite de l'utilisateur, avec l'action exacte et l'état vérifié — jamais déduit d'un simple « go » en prose.
