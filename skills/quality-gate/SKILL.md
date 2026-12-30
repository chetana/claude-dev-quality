---
name: quality-gate
description: "Alias de /go (compatibilité V1) : porte qualité complète avant push ou MR."
---

# Alias → `/go`

Ce skill a été remplacé par **`/go`** en V2 (porte complète liée au `SHA`, preuve par mutation, fils de review, i18n).

Lance `/go` à la place. Ne signe jamais un `GO` sans écrire `.git/dev-quality-go.json` au `SHA` courant.
