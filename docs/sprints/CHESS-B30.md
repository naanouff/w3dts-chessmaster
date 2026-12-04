# Sprint CHESS-B30 — Mise à jour des paquets

Le monorepo w3dts a beaucoup bougé ; npm publie `core` `0.0.38` (et les satellites alignés). ChessMaster est encore sur `0.0.37` / toolchain Electron 35 + Vite 5. Ce sprint aligne tout le graphe de dépendances, sans bump de version produit ni note de release.

Ordre : B30a → B30b → B30c → B30d → B30e. Chaque ticket de code qui change un comportement commence par un test qui échoue. Chaque ticket de code se termine par `pnpm test` et `pnpm check`. Aucun commit sans demande.

Branche : `chore/chess-b30-deps` depuis `develop`.

## Cibles

| Paquet | De | Vers |
| --- | --- | --- |
| `@naanouff/w3dts-core` | `0.0.37` | `0.0.38` |
| `@naanouff/w3dts-animation` | `0.0.14` | `0.0.15` |
| `@naanouff/w3dts-audio` | `0.0.19` | `0.0.20` |
| `@naanouff/w3dts-gproc` | `0.2.8` | `0.2.9` |
| `@naanouff/w3dts-input` | `0.0.21` | `0.0.22` |
| `@naanouff/w3dts-loader-hdr` | `0.0.18` | `0.0.19` |
| `@naanouff/w3dts-logger` | `0.0.22` | `0.0.23` |
| `@naanouff/w3dts-multiplayer-p2p` | `0.0.18` | `0.0.19` |
| `@naanouff/w3dts-physics` | `0.0.28` | `0.0.29` |
| `@naanouff/w3dts-particles` | `0.1.5` | `0.1.5` (pas de publish plus récent) |
| `chessops` | `^0.14.2` | `^0.15.2` |
| `vite` | `^5` | `^8` |
| `electron-vite` | `^3` | `^6` |
| `@vitejs/plugin-react` | `^4` | `^6` |
| `vitest` | `^3` | `^5` |
| `electron` | `^35` | `^45` |
| `electron-builder` | `^26.0` | latest `26.x` |
| `typescript` | `^5.8` | `^6.0.3` |
| `@types/node` | `^22.20.5` | latest `22.x` |
| `react` / `react-dom` | `^19.1` | latest `19.3.x` |
| `draco3dgltf`, `sharp`, `@types/react*` | courants | latest patch |

**Override** `pnpm.overrides["@naanouff/w3dts-core"]` : `0.0.37` → `0.0.38` (particles pinne encore `0.0.37` sur npm ; un seul core pour l’app, physics et particles — garde dans `tests/grabMath.test.ts`).

**TypeScript 7 exclu** : TypeDoc `0.28.20` n’accepte que jusqu’à `6.0.x` ; CI lance `pnpm run docs`.

**@types/node 26 exclu** : la CI reste sur Node 22 ; Electron 45 exige `>=22.12`.

## CHESS-B30a — Contrats ✅

Fichiers : [build.md](../build.md), ce sprint.

Fait :

- [build.md](../build.md) pointe ce sprint pour la mise à jour des paquets et rappelle Node 22 (Electron 45).
- Ce fichier fixe les cibles, l’override core, les exclusions TS7 / `@types/node` 26, et l’ordre des tickets.
- Pas de bump `package.json` `version`. Pas de `docs/releases/`.

## CHESS-B30b — Pins et lockfile ✅

Fichiers : `package.json`, `pnpm-lock.yaml`.

Fait :

- Les pins du tableau sont dans `package.json` ; l’override core vaut `0.0.38`.
- `pnpm install` régénère le lockfile sans dual-core (résolution unique `@naanouff/w3dts-core`).

## CHESS-B30c — API w3dts 0.0.38 ✅

Fichiers : aucun changement source — l’API consommée reste compatible.

Fait :

- `pnpm check` et `pnpm test` (396) passent contre `0.0.38` sans adaptation.
- Pas de nouvel import hors graphe actuel.

## CHESS-B30d — Toolchain Vite 8 / Electron 45 ✅

Fichiers : configs inchangées (`rollupOptions` preload CJS accepté).

Fait :

- `pnpm build` et `pnpm build:web` passent sous Vite 8 / electron-vite 6.
- Avertissements Rolldown `IMPORT_IS_UNDEFINED` sur `default` de `@naanouff/w3dts-logger` depuis le dist core : fallback déjà présent côté moteur, hors scope client.

## CHESS-B30e — Docs versions et gate ✅

Fichiers : [upscale.md](../upscale.md), [ambiances.md](../ambiances.md).

Fait :

- [upscale.md](../upscale.md) cite `core` `0.0.38`.
- [ambiances.md](../ambiances.md) dit particles `0.1.5` avec override core `0.0.38`.
- Gate : `pnpm check`, `pnpm test`, `pnpm run docs`, `pnpm build`, `pnpm build:web`.
- Smoke manuel `pnpm dev` (WebGPU sous Electron 45) hors CI, à faire avant merge.

## Hors de ce sprint

- TypeScript 7 (bloqué par TypeDoc).
- `@types/node` 26.
- Adoption de `@naanouff/w3dts-chess` ou d’autres paquets monorepo non utilisés.
- Bump `0.2.4` → release / note À propos / installateur.
- Republier `particles` sur npm pour pin native `0.0.38` (l’override suffit ici).
