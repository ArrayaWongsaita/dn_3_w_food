# Food Ordering

A single restaurant's site: a Customer orders food online, then collects and pays at the
restaurant at Pickup. `GLOSSARY.md` holds the domain terms.

## Requirements

- Node.js 20.19+, 22.12+, or 24+
- pnpm
- Docker with Docker Compose, for PostgreSQL

## Getting started

```bash
pnpm install
cp .env.example .env
pnpm db:up
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Open http://localhost:3001.

`pnpm install` (and `pnpm build`) generates the Prisma client into `src/generated/prisma`,
which is ignored by git. The automated test expects PostgreSQL to be running (`pnpm db:up`)
and uses a separate `_test` database on the same server.

## Environment

Real environment files (`.env*`) are ignored by git; `.env.example` documents the settings
that are needed. Copy it to `.env`; the defaults match `compose.yaml`:

```bash
cp .env.example .env
```

## Scripts

| Command           | What it does                                       |
| ----------------- | -------------------------------------------------- |
| `pnpm dev`        | Dev server on port 3001                            |
| `pnpm build`      | Production build                                   |
| `pnpm start`      | Serve the production build on 3001                 |
| `pnpm lint`       | ESLint                                             |
| `pnpm typecheck`  | Generate route types and typecheck                 |
| `pnpm db:up`      | Start PostgreSQL in Docker and wait until healthy  |
| `pnpm db:down`    | Stop the PostgreSQL container                      |
| `pnpm db:migrate` | Apply migrations to the development database       |
| `pnpm db:deploy`  | Apply pending migrations without creating new ones |
| `pnpm db:seed`    | Seed the sample menu (safe to run again)           |
| `pnpm test`       | Run the automated home page test over HTTP         |

## Layout

Routes live in `src/app`; `page.tsx` is the home page, rendered on each request from
PostgreSQL through the shared client in `src/lib/prisma.ts`. `prisma/` holds the schema,
migrations and seed; `tests/` holds the automated test; `compose.yaml` runs PostgreSQL in
Docker on host port 5434.
