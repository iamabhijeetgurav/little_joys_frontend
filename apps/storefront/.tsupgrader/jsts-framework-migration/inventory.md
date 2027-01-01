# Storefront CRA-to-Vite Migration Inventory

## Scope

- Repository/workspace: `D:\Projects\LittleJoys\Frontend`
- Package: `apps/storefront` (`littlejoys-frontend`)
- Source: Create React App 5 (`react-scripts`)
- Target: Vite 6 + `@vitejs/plugin-react`
- Migration type: full development/build tooling replacement; React remains the UI framework.
- Official target guidance: [Vite Getting Started](https://vite.dev/guide/), which describes the Vite dev server and production build. The current guide states Node.js 20.19+ or 22.12+ for the current Vite major; this migration initially targets Vite 6, whose package contract must be checked against its selected version before cutover.
- No curated CRA-to-Vite pair guide is available in this skill.

## Source setup and units

- Root `package.json` exposes `storefront:start` (delegates to package `start`) and `storefront:build` (delegates to package `build`).
- Package scripts use `react-scripts start`, `react-scripts build`, and `react-scripts test`; the dev server defaults to port 3000.
- The entry point is `src/index.js`; it mounts `App` under React `StrictMode` and Redux `Provider`.
- `src/App.js` provides BrowserRouter-based route rendering, scroll-to-top behavior, and toast notifications. `src/routes/AppRoutes.js` declares 14 routes, including protected profile/order routes and a fallback redirect to `/`.
- Existing screens, shared components, Redux state, API clients, utilities, CSS, and image assets are framework-independent React/application code and remain in scope for behavioral preservation.
- CRA HTML template: `public/index.html`; static assets: `public/`.
- `Dockerfile` copies `build/` into Nginx. `nginx.conf` provides SPA fallback to `/index.html`.
- Five Jest test files contain 13 test declarations: application home rendering, cake-load error rendering, user authentication state, menu filter state, and cake/add-on cart behavior.
- `src/setupTests.js` registers `@testing-library/jest-dom`. `App.test.js` and `AllCakes.test.js` use Jest module mocks.
- Ten `REACT_APP_*` names appear in the local `.env` file; five are referenced in `src/`. `.env` is ignored and its values are not part of this inventory. README documents the public API/service endpoint variables. Vite will preserve the `REACT_APP_` prefix so deployment configuration names need not change.

## Dependency and lockfile preflight

- `pnpm-lock.yaml` exists at the workspace root and has an `apps/storefront` importer matching the checked-in manifest before migration.
- The package uses the workspace's pnpm lockfile; no package-local npm/yarn lockfile is present.
- Runtime preflight: Node `v26.14.0`; pnpm `12.26.0`. `pnpm` is available via `pnpm.cmd` in PowerShell because the `pnpm.ps1` shim is blocked by the local execution policy.
- No package `engines` field is declared. CRA's existing package graph and selected Vite version runtime requirements must be reconciled before cutover.
- The source dependency graph is registry/lockfile based. The workspace lockfile includes lifecycle/native-sensitive build dependencies (including esbuild); the workspace's `allowBuilds` policy explicitly permits esbuild.

## Source baseline

Baseline state: **source-baseline-blocked**. No application edits had been made when the source baseline was attempted.

- Runtime-validation plan: `.tsupgrader/runtime-validation/eval-plan.json`.
- First standalone result: `.tsupgrader/runtime-validation/standalone-result.json`, plan hash `a724f0f357ba314bdc79406d9e50d0b0d2dbcd929370ec860121f7c026782bba`; incomplete at `production-build`, with output stopping after `react-scripts build` / `Creating an optimized production build...`.
- A second source attempt used plan hash `50c6e6c29ba805e37a2453f7d5e9b06eae8584d7b1daf925229f16f0332bc810`; it was incomplete at `tests-pass`, with output stopping after `react-scripts test`.
- No assertion result was recorded as passing and no source baseline is claimed. CRA build/test processes were observed to remain active without producing further output, then were cleaned up. The machine has only Node `v26.14.0` available on PATH, so compatibility of the legacy CRA toolchain with this host remains an environment/baseline limitation.
- Existing `build/` output is present but is not accepted as a fresh build result.

## Source contract changes

| Contract | Source value | Target value | Why required | Alternatives considered | Validation evidence | Approval status |
|---|---|---|---|---|---|---|
| Development server | `react-scripts start`, port 3000, CRA HMR | Vite dev server, same port and React HMR | Replace CRA's webpack dev server with Vite | Keep CRA as the default server; not a full cutover | Source startup baseline blocked; target startup and route probe pending | unapproved |
| Production build | `react-scripts build` writes `build/` with CRA asset manifest/layout | `vite build` writes `build/`; Vite asset naming/layout | Replace CRA's production bundler while preserving the Docker input directory | Vite output to `dist/` would require changing Docker; retaining CRA build would leave CRA required | Source build baseline blocked; target build and Docker consumer validation pending | unapproved |
| Test runner | `react-scripts test` (Jest) | Vitest while retaining the `test` command name at cutover | Removing CRA also removes its Jest integration; Vite itself has no test runner | Keep `react-scripts` solely for Jest, which prevents removing the source framework | Source tests baseline blocked; target tests pending | unapproved |
| Runtime floor | No package `engines`; source CRA dependency stack | Vite 6 requires Node 18+; confirm exact selected package engine before cutover | Target toolchain requires a supported Node version | Older Vite line could reduce the floor but is not selected | No declared package floor or available minimum-runtime runner; validation pending | unapproved |
| Environment variables | Existing `REACT_APP_*` names | Preserve the same names through Vite's explicit env prefix | Keep deployment/local configuration stable | Rename all values to `VITE_*`, requiring downstream deployment edits | Static source/env-key inventory only; target build/runtime check pending | preserved |
| SPA deployment | Docker copies `build/`; Nginx routes unknown paths to `index.html` | Keep `build/` output and existing Nginx fallback | Preserve current static deployment interface | Change Docker input to Vite's default `dist/` | Docker build/runtime consumer not yet run | preserved |
