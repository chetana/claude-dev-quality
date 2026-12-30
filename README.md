# Pack « Développeur Qualité » V2 pour Claude Code 🇫🇷

Un pack **concret** pour Kevin : il ne se contente pas de donner des conseils, il **bloque le `push` / la création de `MR` tant que la preuve de qualité n'est pas écrite au bon `SHA`**.

Version 2 construite à partir de trois audits réels :
- la ferme de bots Orca (`porte-livraison.py`, `porte-recette.py`, `porte-journal.py`, Mémé/Speedy, QCM `GO`) ;
- le harness Claude Code / Hermes / OpenCode de la machine (`plan-first.sh`, `pre-mr-gate.sh`, `post-compact-reminder.sh`, `diff-review`) ;
- **173 `MR` de Kevin sur 30 jours** (`djust-sales`) : 39 signalements de CI rouge, 164 signalements de test/garde inopérant, 20 fils de review non résolus dont 17 sur des `MR` déjà mergées, et le fameux « je prompte en anglais, il répond en français ».

> Règle de langue : le pack répond **dans la langue du dernier `prompt`**. Anglais → anglais, français → français, même si le code, la spec ou les collègues sont en français.

## Ce que ça change en pratique

| Avant | Avec le pack V2 |
|---|---|
| Kevin écrit en anglais, Claude répond en français | Hook `UserPromptSubmit` + réinjection après `/compact` → **verrouillage à chaque message** |
| « C'est vert » dans la description, `test:web` rouge en CI (!1977) | `/go` lance les vraies vérifications (`just pre-mr` si dispo) et **montre la sortie réelle** |
| Aucun test qui rougit quand on retire la garde (!2098, !2097, !2128) | `/go` exige une **matrice `Mutation \| Résultat`** avant de signer `GO` |
| `MR` mergée avec des fils `Bloquant`/`Important` ouverts (!2097, !2098) | `/go` vérifie **0 fil ouvert au `SHA` courant** ; tout nouveau `commit` annule le `GO` |
| `push` possible sans preuve | Hook `PreToolUse` **fail-closed** : refuse `git push` / `glab mr create` sans preuve au `SHA` relu |

## Installer (2 commandes dans Claude Code)

```
/plugin marketplace add chetana/claude-dev-quality
/plugin install dev-quality@dev-quality
```

Puis copier [`CLAUDE.md.template`](CLAUDE.md.template) dans le `CLAUDE.md` du projet (ou `~/.claude/CLAUDE.md` pour tous les projets).

**Optionnel — mode toujours actif** : `touch ~/.claude/.dev-quality-always` (le hook `SessionStart` injecte les règles au démarrage et après `/compact`).

## Le flux « dire juste go »

1. `/go` → vérifications réelles + matrice de preuve + fils de review + i18n → écrit une preuve liée au `SHA` dans `.git/dev-quality-go.json` **uniquement si tout passe**.
2. `git push` / `glab mr create` → le hook relit le `SHA` courant ; si la preuve est absente ou périmée, **blocage** avec la commande à relancer.
3. `/review-diff` → verdict `GO` / `NO GO` ancré au `SHA` relu, deux axes séparés **Standards** et **Spec**.

| Commande | En clair |
|---|---|
| `/go` | La porte complète avant `push` / `MR` : la seule commande à retenir |
| `/review-diff` | Relit le `diff` avec `fichier:ligne` et gravité, sans mélanger style et conformité spec |
| `/spec-first` | Avant de coder : but, périmètre, critères testables, plan de `test` |

## Repères djust-sales intégrés à `/go`

- **`just pre-mr`** (`arch:layout`, `lint-sql`, `vitest`, `ruff`/`mypy`, Quality Gate Sonar) si la commande existe ; sinon les checks du projet.
- **Tests qui rougissent** : pour chaque nouveau comportement, retirer la garde doit faire échouer au moins un `test` (mutation).
- **i18n / recette** : espaces insécables avant `: ; ? !`, casse exacte `DJUST`, `fr`/`en` cohérents, source + version du proto si l'UI bouge, 0 écart non déclaré.
- **Fils de review** : `0` fil `Bloquant`/`Important` non résolu sur la `MR` au `SHA` jugé.
- **`GO` explicite** avant `merge`, `preprod`/`prod`, message externe, suppression ou dépense.

## Glossaire (mots anglais du quotidien)

| Mot | En clair |
|---|---|
| `prompt` | Ce que tu écris à Claude |
| `skill` | Une recette appelée avec `/nom` |
| `hook` | Un script qui s'allume automatiquement sur une action |
| `diff` | La liste exacte des lignes changées |
| `SHA` | L'identifiant unique du dernier `commit` |
| `just pre-mr` | La commande de vérifications avant `MR` du projet |
| `mutation` | Retirer volontairement une ligne pour vérifier qu'un `test` échoue |
| `MR` / `PR` | Demande de fusion vers la branche principale |
| `GO` / `NO GO` | Accord / refus explicite, lié au `SHA` vérifié |

## Désactiver

Dire « stop quality mode » ou « mode normal » ; supprimer `~/.claude/.dev-quality-always` pour couper l'injection automatique. Le hook de `push` reste actif tant que le plugin est installé (retirer le plugin pour le désactiver).

## Licence

MIT. Même lignée de packaging que [`chetana/mode-tdah`](https://github.com/chetana/mode-tdah) (amont : `ayghri/i-have-adhd`, Ayoub G.).
