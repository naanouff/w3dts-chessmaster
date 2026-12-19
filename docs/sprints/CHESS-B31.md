# Sprint CHESS-B31 — Domaines web, CI et matrice de tests

Aligner le canal web sur studio/player (`chessmaster.w3dts.com` / `beta.chessmaster.w3dts.com`), resserrer la CI, puis couvrir les parcours produit par une matrice unit + e2e et verrouiller le contrat PBR Khronos + optimisations.

Ordre : B31a → B31b → B31c → B31d → B31e → B31f. Chaque ticket de code commence par un test qui échoue et se termine par `pnpm test` et `pnpm check`. Aucun commit sans demande.

Branche : `feature/chess-b31-domains-tests` depuis `develop`.

## Décisions

| Sujet | Choix |
| --- | --- |
| Deploy web | Vercel Git (comme studio/player) ; plus de job GHA `deploy-web` |
| Production Branch Vercel | `main` (le default GitHub reste `develop`) |
| Domaines | `chessmaster.w3dts.com` ← Production · `beta.chessmaster.w3dts.com` ← branche `develop` |
| NSIS | Inchangé : `package-windows` sur `main` / `release/*` (CI push inclut `release/**`) |
| CI verify | `main` + `develop` + `release/**` (+ PRs) ; jobs `test` + `e2e` |
| Matériaux | Runtime **Khronos** metallic-roughness (`CORE_PBR_KHR_FLAGS`, `PBRGraph`) ; pas de migration OpenPBR côté jeu |
| E2E | Playwright contre `out/renderer` ; `?e2eShell=1` saute WebGPU en CI |

## CHESS-B31a — Domaines Vercel + Cloudflare ✅

Ops, projet `w3dts-chessmaster` (`prj_iwZRNTDcsRjHftHKURGcyJfASboS`).

Fait :

- Homepage GitHub → `https://chessmaster.w3dts.com`.
- Production Branch = **`main`** ; `outputDirectory` = `out/renderer`.
- Domaines Vercel : `chessmaster.w3dts.com` (Production) ; `beta.chessmaster.w3dts.com` → **`develop`**.
- CNAME Cloudflare DNS only → `c6f0391a53aa5671.vercel-dns-016.com` ; verify + HTTPS 200.
- Doc ops `w3dts` `documentation/ops/deployment-cloudflare.md`.

## CHESS-B31b — CI alignée studio/player ✅

Fichiers : `.github/workflows/ci.yml`, `.github/workflows/branch-policy.yml`, [build.md](../build.md), `.cursor/rules/release-installer.mdc`.

Fait :

- Triggers : `main`, `develop`, `release/**` (+ PRs `main`/`develop`).
- Job `deploy-web` retiré ; job `e2e` après `test`.
- Branch policy : `dependabot/*` → `develop`.
- Docs dual-canal + Vercel Git.

## CHESS-B31c — Matrice documentée ✅

Fichiers : [test-matrix.md](../test-matrix.md), [vitrine.md](../vitrine.md), [qa-alpha.md](../qa-alpha.md).

Fait :

- Matrice Unit / E2E / Manuel.
- Scripts `pnpm test` / `pnpm test:e2e` cités.

## CHESS-B31d — Unitaires P1 (FEN) ✅

Fichiers : `tests/chessMatch.test.ts`.

Fait :

- En passant, mat, pat, échec double (seuls coups de roi), roque à travers une case contrôlée.

## CHESS-B31e — Contrats Khronos + optimisations ✅

Fichiers : `tests/khronosPbrContract.test.ts` (+ presets / assets déjà couverts).

Fait :

- `CORE_PBR_KHR_FLAGS` / `PBRGraph` / `PBRMasterNode` ; pas d’OpenPBR runtime jeu.
- Presets Fluide sans AO/SSR/bloom déjà dans `chessGraphics.test.ts`.

## CHESS-B31f — E2E Playwright (web) ✅

Fichiers : `e2e/`, `package.json` (`test:e2e`), `src/renderer/main.tsx` (`e2eShell`), `vite.web.config.ts` (`VITE_APP_VERSION`).

Fait :

- Smoke : accueil, À propos (version), Options/Équilibré, CPU, pause→accueil, Apprendre, langue English.
- Job CI `e2e` (Chromium).

## Hors de ce sprint

- `security.yml` / Gitleaks (suite CSQ studio).
- semantic-release.
- E2E Electron / installateur NSIS.
- Bench fps GPU en CI.
- KTX2 / Basis à la place de WebP/JPEG.
- Migration matériaux OpenPBR sur les pièces ou sets.
