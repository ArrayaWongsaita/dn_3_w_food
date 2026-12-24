# Food Ordering

A single restaurant's site: a Customer orders food online, then collects and pays at the
restaurant at Pickup. `GLOSSARY.md` holds the domain terms.

## Requirements

- Node.js 20.9 or newer
- pnpm

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3001.

## Environment

Real environment files (`.env*`) are ignored by git; `.env.example` documents the settings
that are needed. Copy it and fill in your own values when a feature needs them:

```bash
cp .env.example .env
```

## Scripts

| Command          | What it does                       |
| ---------------- | ---------------------------------- |
| `pnpm dev`       | Dev server on port 3001            |
| `pnpm build`     | Production build                   |
| `pnpm start`     | Serve the production build on 3001 |
| `pnpm lint`      | ESLint                             |
| `pnpm typecheck` | Generate route types and typecheck |

## Layout

Routes live in `src/app`; `page.tsx` is the home page.
