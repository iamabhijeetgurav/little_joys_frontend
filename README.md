# Little Joys Frontend

React and Vite monorepo for the Little Joys cake shop. It contains a customer storefront and an administration app.

## Project layout

```text
apps/
  storefront/   Customer browsing, cart and checkout
  admin/        Administration interface
pnpm-workspace.yaml
pnpm-lock.yaml
```

## Requirements

- Node.js and pnpm
- Little Joys backend services running for live data
- Docker Desktop or Docker Engine for container builds

## Local setup

From the repository root, install dependencies.

```sh
pnpm install --frozen-lockfile
```

Copy each app's `.env.example` to `.env` and adjust the API addresses for your local backend. Vite reads these values when starting or building the app.

```powershell
Copy-Item apps/storefront/.env.example apps/storefront/.env
Copy-Item apps/admin/.env.example apps/admin/.env
```

Start either app in its own terminal.

```sh
pnpm storefront:start
pnpm admin:start
```

| App | Development URL |
| --- | --- |
| Storefront | http://localhost:3000 |
| Admin | http://localhost:3002 |

## Production builds

```sh
pnpm storefront:build
pnpm admin:build
```

The storefront output is in `apps/storefront/build`. The admin output is in `apps/admin/dist`.

## Docker images

Build the frontend bundles first, then run these commands from the repository root.

```sh
docker build -t littlejoys-storefront:local apps/storefront
docker build -t littlejoys-admin:local apps/admin
```

The images serve the static bundles with Nginx. The admin container's API routes expect the backend services on the Compose network. The storefront's example API addresses point to the host's published backend ports.

## Environment files

Each app includes an `.env.example` with local API settings. Keep your local `.env` files out of Git. Frontend environment values are included in the browser build, so use only public configuration there.

## Workspace commands

| Command | Purpose |
| --- | --- |
| `pnpm storefront:start` | Start the storefront |
| `pnpm admin:start` | Start the admin app |
| `pnpm storefront:build` | Build the storefront |
| `pnpm admin:build` | Build the admin app |

