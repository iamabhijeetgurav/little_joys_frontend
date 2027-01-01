# Storefront CRA-to-Vite Migration Plan

Target is being built in `apps/storefront`, in the existing package and workspace. The current CRA scripts and package remain until Vite behavior is validated and the user approves final cutover.

| ID | Work item | Source evidence | Target design | Dependencies | Validation | Status |
|---|---|---|---|---|---|---|
| 1 | Inventory source and establish baseline | `package.json`, CRA public HTML, `src/`, Docker/Nginx, five test files | Record package, behavior families, deployment and contracts | None | Runtime-validation standalone baseline | blocked: source baseline incomplete on Node v26.14.0; see `inventory.md` |
| 2 | Add Vite target setup | CRA 5 scripts; admin package already uses Vite 6 | Add Vite 6 and React plugin; configure React JSX, port 3000, and `build/` output without changing production dependency versions | 1 | Vite production build | pending |
| 3 | Move HTML entry to Vite | `public/index.html` uses CRA `%PUBLIC_URL%` template variables | Add Vite root `index.html`, use Vite module entry, preserve title/meta/third-party assets and public static files | 2 | Build output HTML/assets and home route | pending |
| 4 | Migrate environment access | Five source service modules reference `process.env.REACT_APP_*`; local values use the same prefix | Use `import.meta.env` and configure `REACT_APP_` as an allowed public prefix; preserve existing environment variable names | 2 | Build and route/API initialization checks without requiring backend calls | pending |
| 5 | Move test execution to Vite-compatible runner | 5 Jest files / 13 declarations; CRA supplies Jest config and setup | Add Vitest + jsdom config and adapt Jest-only mocks while preserving behavior assertions; retain equivalent `test` command at final cutover | 2 | Run the complete storefront unit suite | pending |
| 6 | Verify React storefront parity | Existing 14 routes, Redux provider, shared components and screens | Keep React 18, Router, Redux, assets, CSS and application behavior unchanged | 3, 4, 5 | Target runtime validation: build, tests, dev server HTTP probe; target browser flow only if separately approved | pending |
| 7 | Verify deployment contract | Docker copies `build/`; Nginx SPA fallback | Preserve `build/` output directory and existing deployment files | 2, 3, 6 | Run the repository's Docker consumer/build if Docker is available; otherwise mark repository readiness blocked | pending |
| 8 | Update package documentation | README currently documents CRA and npm commands | Document Vite commands, environment handling, and workspace pnpm usage | 2, 3, 4, 5 | Documentation consistency review | pending |
| 9 | Review contracts and cut over | Source scripts and CRA dependency remain during target validation | At approval only: route normal `start`, `build`, and `test` commands to Vite/Vitest and remove CRA-only source setup/dependency | 6, 7, 8 | Fresh target standalone runtime validation, exact package commands, minimum runtime check | blocked pending user approval |

## Contract changes

| Contract | Source value | Target value | Why required | Alternatives considered | Validation evidence | Approval status |
|---|---|---|---|---|---|---|
| Development server | CRA server on port 3000 with CRA HMR | Vite server on port 3000 with Vite HMR | Vite is the requested target | Retain CRA start command, which would not complete migration | Source baseline is blocked; target route/HMR/error/exit checks pending | unapproved |
| Production build/output | CRA build under `build/`, CRA asset manifest and asset layout | Vite build under `build/`; asset names/layout differ | Replace CRA bundler while keeping Docker's input directory stable | Keep CRA for builds or switch Docker to `dist/` | Target build and Docker consumer validation pending | unapproved |
| Test runner | CRA-integrated Jest | Vitest; retain the `test` script name | CRA removal removes its Jest integration | Keep CRA only to run tests, leaving the source framework required | Source tests baseline blocked; Vitest run pending | unapproved |
| Runtime floor | No `engines` declaration; CRA's dependency runtime requirement | Vite 6 Node 18+ requirement | Vite 6 will not run below its declared minimum | Choose an older Vite line (not preferred) or retain CRA | Verify selected Vite engine, reconcile CI/container/developer requirements, test on Node 18 before cutover | unapproved |
| Public environment variable names | `REACT_APP_*` | Same `REACT_APP_*` names via Vite `envPrefix` | Preserve existing deployment inputs | Rename to `VITE_*` | Target build/runtime probe pending | preserved |
| Container static directory | Docker copies `build/` | Continue writing to `build/` | Preserve current Docker contract | Update Docker to `dist/` | Docker build/consumer run pending | preserved |
| Baseline comparison | Source standalone result was incomplete | Independent target standalone result; compare named assertions and record source blocker | Full framework swap changes validation commands/plan hash | Do not compare unlike plans as an upgrade run | Source and target result artifacts will be retained separately | preserved |

## Cutover gate

Do not switch the default scripts, remove CRA, or claim repository-level completion until target runtime validation is fresh and passing, the Docker consumer has been run or explicitly marked blocked, the Node floor has been tested/reconciled, and the user approves the listed material contract changes.
