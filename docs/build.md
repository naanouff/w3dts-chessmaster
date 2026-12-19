# Compiler

## Prérequis

- Node.js 22 ou plus récent (Electron 45 exige `>=22.12`)
- pnpm
- Un GPU qui expose **WebGPU** (Direct3D 12 sous Windows). L’application n’active pas `--enable-unsafe-webgpu`.

Mise à jour des paquets moteur et toolchain (w3dts `0.0.38`, Vite 8, Electron 45, TypeScript 6) : [CHESS-B30](sprints/CHESS-B30.md). TypeScript 7 reste hors scope tant que TypeDoc ne le prend pas.

## Scripts

```bash
pnpm install
pnpm test
pnpm dev
pnpm bench:graphics
pnpm dist
pnpm build:web
```

`pnpm bench:graphics` mesure les combinaisons graphiques et écrit `tmp/graphics-bench.json`. Ce dossier n’est pas versionné.

`pnpm dist` produit l’installateur NSIS Windows. Avant le build, `pnpm prune:public` retire les GLB de pièces, les WebP hors contrat de densité et les props de scène aux paliers inutiles. Les props d’ambiance livrés sont dans `public/sets/` (`pnpm ship:set-props` après un `pnpm clean:set-props` local). Les cibles macOS et Linux sont déclarées, sans notarisation ni signature. Le numéro, la note et la release GitHub sont dans [Version](semver.md).

`pnpm build:web` produit le rendu statique dans `out/renderer` (Vite, sans Electron). Projet Vercel `w3dts-chessmaster` : Vercel Git déploie `main` → `https://chessmaster.w3dts.com` et `develop` → `https://beta.chessmaster.w3dts.com` ([CHESS-B31](sprints/CHESS-B31.md)). L’installeur NSIS reste en CI sur `main` / `release/*`. `pnpm test:e2e` lance Playwright sur le build web (`?e2eShell=1` saute WebGPU). `pnpm compress:audio` réencode les clips en Ogg Opus.

Le code source de ce client et les paquets moteur sont sous licence propriétaire. Voir [LICENSE](../LICENSE).

Moteur : [naanouff/w3dts](https://github.com/naanouff/w3dts).

La partie entre deux machines est [multijoueur.md](multijoueur.md). Le relais est [w3dts-relay](https://github.com/naanouff/w3dts-relay), à `wss://relay-production-01c1.up.railway.app/v1/chessmaster`. `VITE_CHESS_RELAY_URL` remplace cette adresse.
