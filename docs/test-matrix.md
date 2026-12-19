# Matrice de tests

Une ligne = un comportement. Colonnes : **Unit** (Vitest), **E2E** (Playwright web), **Manuel** (hors CI).

Référence parcours et sévérités : [Plan QA de l’alpha](qa-alpha.md). Sprint : [CHESS-B31](sprints/CHESS-B31.md).

Scripts : `pnpm test` · `pnpm test:e2e` · `pnpm check`.

Légende : ✅ en place · — hors automatisation cette campagne.

## Règles et partie

| Comportement | Unit | E2E | Manuel |
| --- | --- | --- | --- |
| Légalité coups, roques, captures, promotion auto dame | ✅ | — | — |
| Roque : surbrillance g/c **et** case tour (dépôt) | ✅ [B32](sprints/CHESS-B32.md) | — | ✅ |
| Prise en passant, échec double, pat, mat, roque à travers échec | ✅ | — | — |
| Pendule, drapeau, gel pause | ✅ | — | — |
| Matériel insuffisant, nulle CPU | ✅ | — | — |
| Contre l’ordinateur (démarrage plateau) | — | ✅ shell | ✅ WebGPU |
| Hotseat mat du berger | — | — | ✅ |
| En ligne (code `0000` refusé) | ✅ `acceptJoinCode` | — | ✅ relay |
| Apprendre une ouverture | ✅ trainer | ✅ | ✅ |
| Persistance / corruption / plafond saves | ✅ | — | ✅ |

## Shell et UX

| Comportement | Unit | E2E | Manuel |
| --- | --- | --- | --- |
| Accueil visible | partiel | ✅ | ✅ |
| Esc / pause / fin de partie (logique) | ✅ | ✅ pause→accueil | ✅ |
| Langues (parité 8 catalogues) | ✅ | ✅ sélecteur en | ✅ 8 langues |
| À propos = version `package.json` | ✅ release note | ✅ | ✅ |
| Changer préréglage sans quitter | ✅ presets | ✅ Options | ✅ |

## Graphismes, assets, PBR

| Comportement | Unit | E2E | Manuel |
| --- | --- | --- | --- |
| Presets Fluide→Natif, passes opt-in | ✅ | — | ✅ fps GPU |
| Runtime Khronos (`CORE_PBR_KHR_FLAGS`, `PBRGraph`) | ✅ | — | — |
| Pas OpenPBR runtime jeu | ✅ | — | — |
| Densité texels / prune public | ✅ | — | — |
| Draco maîtres HD ; props sans Draco | ✅ | — | — |
| Ambiances, props manquants | ✅ | — | ✅ |

E2E web utilise `?e2eShell=1` (shell sans WebGPU) pour la CI. Le rendu 3D réel reste manuel.

## Hors CI (reste manuel)

GPU intégré / milieu / haut · fenêtres et DPI · Windows 10/11 · Ollama présent/absent · NSIS install · 20× fermeture–reprise · Fluide ≥ 30 img/s sur la machine faible.

Voir la [matrice QA](qa-alpha.md#matrice) et le [smoke test](qa-alpha.md#smoke-test).
