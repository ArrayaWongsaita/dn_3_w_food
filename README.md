# Food Ordering

A single restaurant's site: a Customer orders food online, then collects and pays at the
restaurant at Pickup. `GLOSSARY.md` holds the domain terms.

## Requirements

- Node.js 20 or newer
- pnpm

## Getting started

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Open http://localhost:3001.

## Environment

Real environment files (`.env*`) are ignored by git. `.env.example` documents the settings
that are needed; copy it to `.env` and fill in your own values.

## Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `pnpm dev`        | Dev server on port 3001                       |
| `pnpm build`      | Production build                              |
| `pnpm start`      | Serve the production build on port 3001       |
| `pnpm lint`       | ESLint                                        |
| `pnpm typecheck`  | Generate route types and typecheck            |

## Layout

- `src/app` — App Router routes, `page.tsx` is the home page
- `public` — static assets
