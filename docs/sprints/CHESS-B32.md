# Sprint CHESS-B32 — Roque jouable au dépôt

Le roque est légal dans chessops et dans `ChessMatch.tryMove` (roi→g/c et roi→tour). En partie, le dépôt vers la tour est refusé : « déplacement non autorisé ». Cause : `legalSquares` ne surligne que g/c, alors que chessops encode le roque vers la case de la tour.

Signal : [PT-008](../qa-alpha.md#pt-008--roque-refusé-au-dépôt). Correctif d’écran déjà en prod : pas de maquette.

Ordre : B32a → B32b. Chaque ticket de code commence par un test qui échoue et se termine par `pnpm test` et `pnpm check`. Aucun commit sans demande.

Branche : `fix/chess-castling-drop` depuis `develop`.

## Décisions

| Sujet | Choix |
| --- | --- |
| Cible légale UI | Case d’arrivée du roi **et** case de la tour |
| `tryMove` | Inchangé (normalisation + `castle` déjà en place) |
| Hôte 3D | Aucun changement : les overlays lisent `legalSquares` |
| Apprendre / E2E geste | Hors sprint |

## CHESS-B32a — Tests qui reproduisent ✅

Fichiers : `tests/chessMatch.test.ts`.

Fait :

- `legalSquares` attend g/c **et** h/a quand le roque est légal.
- Séquence depuis `starting()` puis O-O via `e1→g1` et `e1→h1`.
- Queenside : `e1→c1` et `e1→a1` → `O-O-O`, tour `a1→d1`.

## CHESS-B32b — `legalSquares` expose les deux encodages ✅

Fichiers : `src/chess/rules/ChessMatch.ts`, tests B32a.

Fait :

- Pour un roque (`castlingSide`), `legalSquares` ajoute la case tour **et** `kingCastlesTo`.
- Gate : `pnpm test` et `pnpm check` verts.

## Hors de ce sprint

- Mode Apprendre : normaliser le dépôt roi→tour avant `isBookMove` si une ligne `O-O` casse encore.
- E2E Playwright du geste 3D.
- Note de release / bump semver (patch sous `0.x` à la livraison).
