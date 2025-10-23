## Quick orientation for AI contributors

- Framework: Next.js 15 (App Router). Entry points live under `app/` (server components and route handlers). Top-level scripts in `package.json` are `dev`, `build`, `start`.
- Database: Prisma (Postgres datasource in `prisma/schema.prisma`). The app imports the Prisma client from `lib/client.ts`.

## Big picture and important files

- `prisma/schema.prisma` — canonical DB schema (provider: `postgresql`, URL from `DATABASE_URL`).
- `lib/client.ts` — creates and exports `prisma`. It uses `@prisma/client/extension` and `@prisma/extension-accelerate` and caches the client on `globalThis` in development. Do not replace this pattern with a plain `new PrismaClient()`; keep the `$extends(withAccelerate())` and global caching.
- `app/api/.../route.ts` — server route handlers call `prisma` directly (example: `app/api/webhooks/clerk/route.ts`). Many server components import `prisma` (see `app/*` and `lib/*`).

## Developer workflows and commands (project-specific)

- Start dev server with hot reload:

  npm run dev

- Generate Prisma client (after schema change or when fixing generator issues):

  npx prisma generate --schema=prisma/schema.prisma

- Create a new migration (local development, creates `prisma/migrations`):

  npx prisma migrate dev --name init --schema=prisma/schema.prisma

- Apply migrations in production/CI (when you have a migrations history):

  npx prisma migrate deploy --schema=prisma/schema.prisma

Notes: `package.json` contains `@prisma/client` (runtime) and `prisma` (CLI). Prefer using the workspace `npx prisma ...` so the repo's pinned Prisma is used.

## Why you're seeing repeated "initial" / generate prompts

- There is no `prisma/migrations/` directory in this workspace. When the Prisma CLI detects a database that is not in sync with a migration history it may prompt you to "create the initial migration" or run `prisma generate` repeatedly.
- Typical root causes in this repo:
  - `DATABASE_URL` is not set or points to a DB with an unexpected schema. (Check `.env` or your environment variables; `prisma/schema.prisma` reads `env("DATABASE_URL")`.)
  - A migration history hasn't been created yet: you need to run `prisma migrate dev --name init` once for local development.
  - Version skew between `prisma` and `@prisma/client` can cause confusing messages. `package.json` shows `@prisma/client@^6.18.0` and `prisma@^6.17.1` — align those if you see strange behavior.

## Concrete steps to resolve the repeated prompt (safe, reproducible)

1. Ensure `DATABASE_URL` is set for your shell/session. Example (bash):

   export DATABASE_URL="postgresql://user:pass@localhost:5432/mydb"

2. If this is a new local project (empty DB), run:

   npx prisma migrate dev --name init --schema=prisma/schema.prisma
   npx prisma generate --schema=prisma/schema.prisma

3. If you are connecting to an existing DB you want to adopt (bring Prisma up to date):

   npx prisma db pull --schema=prisma/schema.prisma   # introspect current DB into schema
   # optionally create a baseline migration after review

4. If `prisma generate` still asks you to "create initial migration" after completing steps above, check:
   - `prisma/migrations` exists and contains at least one migration folder
   - `DATABASE_URL` is the same DB you intend to manage
   - `npm install` has been run and `prisma` + `@prisma/client` versions are compatible

## Patterns and conventions for edits

- Always import `prisma` from `lib/client.ts`. The file uses `@prisma/extension-accelerate` — preserve the extension and the global caching in serverless/dev.
- Server components and route handlers call prisma directly (no separate data service layer). Be careful with heavy queries inside React server components (move to api routes if necessary).

## Troubleshooting quick-reference

- Missing migrations: run `npx prisma migrate dev --name init --schema=prisma/schema.prisma`.
- Mismatched versions: align `prisma` and `@prisma/client` in `package.json`, then `npm install` and `npx prisma generate`.
- If unsure which DB is used: echo $DATABASE_URL or check your hosting/CI secrets.

If anything in this file is unclear or you'd like more examples (typical queries, common pitfalls around Next.js server components + Prisma accelerate), tell me which area to expand.
