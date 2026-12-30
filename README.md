# Pack « Développeur Qualité » pour Claude Code 🇫🇷

Un petit pack pour travailler avec **Claude Code** en mode *qualité avant vitesse*, sans bots ni outils compliqués.

C'est l'équivalent, en version simple, de ce que j'ai mis en place pour mes bots avec leurs `SOUL.md` (leur « âme » : leur rôle, leurs règles, leurs limites) : **une règle de départ + 3 skills + 1 interrupteur**. Tout est expliqué en français facile, avec les mots techniques anglais gardés tels quels (`prompt`, `skill`, `diff`, `hook`, `merge`…).

> Règle de langue : le pack répond **dans la langue du dernier `prompt`**. Si tu écris en anglais, il répond en anglais ; si tu écris en français, il répond en français. Fini la réponse en français quand tu promptes en anglais.

## Les 3 problèmes que ça règle

1. **La langue qui dérape** → règle explicite dans le `CLAUDE.md` : répondre dans la langue du dernier `prompt`.
2. **« Il faut tout réexpliquer à chaque fois »** → 3 `skills` (des recettes prêtes à l'emploi) qu'on appelle d'un seul mot.
3. **« C'est fini » sans preuve** → avant de dire « fait », le pack relance les vérifications et montre le vrai résultat de la commande.

## Installer (2 commandes dans Claude Code)

```
/plugin marketplace add chetana/claude-dev-quality
/plugin install dev-quality@dev-quality
```

Ensuite, copie [`CLAUDE.md.template`](CLAUDE.md.template) dans le `CLAUDE.md` de ton projet (ou dans `~/.claude/CLAUDE.md` pour tous tes projets), et adapte les 2-3 lignes sur ton rôle et ta stack.

**Optionnel — mode toujours actif** (ne plus avoir à réexpliquer à chaque session) :

```
touch ~/.claude/.dev-quality-always
```

Pour éteindre : `rm ~/.claude/.dev-quality-always`, puis `/plugin uninstall dev-quality@dev-quality`.

## Les 3 skills (recettes à lancer d'un mot)

| Commande | En clair | Quand l'utiliser |
|---|---|---|
| `/spec-first` | Avant d'écrire du code : 1 phrase sur le but, les critères à vérifier, et le plan de `test` | Quand la demande est floue ou le ticket pas clair |
| `/review-diff` | Relit le `diff` (ce qui a changé) et donne `GO` / `NO GO` avec les lignes exactes | Avant de faire relire ou merger une `MR` / `PR` |
| `/quality-gate` | Lance les vérifications (`test`, `lint`, `typecheck`), relit le `diff`, cherche les secrets → un seul verdict `GO` / `NO GO` | Avant de dire « c'est fait » ou de demander un `GO` pour merger |

## L'« âme » (règles de base)

Tout est dans [`CLAUDE.md.template`](CLAUDE.md.template). En résumé, 8 règles simples :

1. Commencer par **la prochaine action**, pas par un bla-bla.
2. Répondre **dans la langue du dernier `prompt`** (anglais → anglais, français → français).
3. Numéroter quand il y a plusieurs étapes, et finir par **une seule** action concrète.
4. **Vérifier avant d'affirmer** : relire le fichier, la ligne ou la sortie de commande soi-même ; sinon dire « non vérifié ».
5. Ne jamais dire « fait » sans avoir lancé la vérification et montré son vrai résultat.
6. **La qualité avant la vitesse** : une `MR` ouverte et bien relue vaut mieux qu'un `merge` rapide qui casse.
7. Demander un **`GO` explicite** avant `merge`, mise en `preprod`/`prod`, message externe, suppression ou dépense.
8. Ne jamais afficher ni copier de secret (mot de passe, token, clé).

## Petit glossaire (les mots anglais du quotidien)

| Mot | En clair |
|---|---|
| `prompt` | Ce que tu écris à Claude |
| `skill` | Une recette qu'on appelle avec `/nom` |
| `hook` | Un script qui s'allume tout seul au démarrage d'une session |
| `diff` | La liste exacte des lignes changées |
| `test` / `lint` / `typecheck` | Les vérifications automatiques du projet |
| `MR` / `PR` | Une demande de fusion de ton code dans la branche principale |
| `merge` | Fusionner ton code dans la branche principale |
| `GO` / `NO GO` | Accord / refus explicite avant une action risquée |

## Désactiver

Dire « stop quality mode » ou « mode normal » pour la session ; supprimer `~/.claude/.dev-quality-always` pour l'éteindre partout.

## Licence

MIT. Même idée de packaging que [`chetana/mode-tdah`](https://github.com/chetana/mode-tdah) (projet d'origine : `ayghri/i-have-adhd`, Ayoub G.).
