# Twixtor Archive

KDrama twixtor clip archive — users browse, download, and bookmark slow-motion drama clips. Admin panel for managing dramas, actors, videos, and access codes.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/twixtor-archive run dev` — run the frontend (port 18087)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only, run this after schema changes)
- Required env: `DATABASE_URL` — Postgres connection string (auto-set by Replit)
- Optional env: `ADMIN_USERNAME` (default: `owner`), `ADMIN_PASSWORD` (default: `twixtor2024`)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5 + bcryptjs + JWT (jsonwebtoken)
- Frontend: React + Vite + Tailwind v4, wouter router
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/db/src/schema/` — DB schema (source of truth for all tables)
- `lib/api-spec/openapi.yaml` — OpenAPI contract
- `lib/api-client-react/src/generated/` — generated React Query hooks (do not edit)
- `artifacts/api-server/src/routes/` — all API route handlers
- `artifacts/api-server/src/middlewares/auth.ts` — JWT auth middleware
- `artifacts/twixtor-archive/src/` — frontend React app
- `artifacts/twixtor-archive/src/index.css` — design tokens + glass/neon utility classes
- `artifacts/twixtor-archive/src/components/ProfileCard.jsx` + `ProfileCard.css` — React Bits ProfileCard
- `artifacts/twixtor-archive/public/avatars/` — team avatar images (background removed)

## Architecture decisions

- Admin user auto-seeded on server startup if no admin exists — credentials from `ADMIN_USERNAME`/`ADMIN_PASSWORD` env vars or hardcoded defaults
- JWT tokens stored in `localStorage` as `twixtor_token` and sent as `Authorization: Bearer`
- Role-based access: `user` (normal) | `admin` (full access). Normal registration always creates `user` role
- DB schema pushed manually with `pnpm --filter @workspace/db run push` — must be run after any schema change
- Frontend always dark — no light mode toggle, single `:root` theme

## Product

- Browse KDrama twixtor clips organized by drama and actor
- User registration + access code verification to unlock downloads
- Favorites, bookmarks, download history
- Admin panel: manage dramas, actors, videos, access codes, users, ads, settings
- Profile page with team ProfileCards (React Bits 3D tilt card)

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Run `pnpm --filter @workspace/db run push` before starting the API server for the first time, or after schema changes
- Admin seed only runs once (on first startup when no admin exists). To reset, delete the admin user from DB
- `artifacts/twixtor-archive/public/avatars/` contains the 4 team avatar PNG files with backgrounds removed
- ProfileCard component is in JSX (`ProfileCard.jsx`), not TSX — this avoids type issues with the tilt animation logic

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
