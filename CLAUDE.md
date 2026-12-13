# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Personal life planner (notes, expense/income tracker with charts, calendar with reminders). Goal: a fresh clone should eventually run with a single `docker compose` command and offer a demo login. Avoid adding manual setup steps.

If a `plan.md` exists in the repo root, it is the roadmap (it is gitignored, so usually only on the owner's machine); read it for context on planned features. Only start a milestone when explicitly asked to; otherwise do just the task requested. When a milestone you were asked to implement passes its "Done when" check, tick it in the status checklist and add a short "Notes" entry under it on what changed from the plan.

Stack: Next.js 16 (App Router, `cacheComponents` on) + React 19 + TypeScript, PostgreSQL 17 via `pg` with plain SQL (no ORM), Tailwind v4 with hand-written components (no component library), Vitest. Better Auth for auth. Planned: Recharts, FullCalendar, react-markdown, date-fns. Validation and CSV parsing are hand-written. Don't add new libraries without asking.

## Commands

```bash
npm run dev:all               # env:init + db:up + db:migrate + db:seed + dev, in that order
npm run env:init              # copy .env.example to .env if missing (DATABASE_URL is required, no fallback)
npm run db:up                 # Postgres on localhost:${DB_PORT:-5432}, waits for healthy
npm run db:migrate            # apply pending db/migrations/*.sql
npm run db:seed               # run db/seed.sql (must stay idempotent: dev:all runs it on every start)
npm run dev
npm run check                 # lint + typecheck + format:check + tests
npm test                      # vitest run
npx vitest run src/lib/cn.test.ts     # single file
npx vitest run -t "pendingMigrations" # by test name
```

A milestone is verified when `npm run check` passes plus a manual browser check. Keep `dev:all` working as the single local start command: new setup steps belong in it, not in manual instructions.

## Architecture

- **Routes:** `src/app/(app)/` is a route group whose layout renders the sidebar shell; feature pages (dashboard, notes, finances, calendar) live under it. `/` redirects to `/dashboard`. Auth pages (login, signup) live in `(auth)/`. `src/proxy.ts` (Next 16's renamed middleware) redirects requests without a session cookie to `/login`; it only checks the cookie, so `getCurrentUser()` remains the real check.
- **Features:** code is organised by feature in `src/features/<name>/` with `queries.ts` (reads, called from Server Components), `actions.ts` (Server Actions for mutations) and `validate.ts`. Shared UI is in `src/components/ui/`.
- **Auth:** Better Auth (email + password, DB sessions) is configured in `src/lib/auth.ts` with the shared `pg` Pool; its tables (`user`, `session`, `account`, `verification`, camelCase columns) are in `002_auth.sql`. Login/signup/logout are Server Actions in `src/features/auth/actions.ts` (the `nextCookies()` plugin sets the cookie). `/api/auth/*` is Better Auth's route handler. The demo account (`demo@example.com` / `demo1234`) is created by `scripts/seed.ts`, since its password must be hashed.
- **Database access:** `src/lib/db.ts` holds one `pg` Pool, stored on `globalThis` so dev hot reloads don't leak connections. Use `query<T>(sql, params)` with `$1, $2` placeholders, and `getPool().connect()` only for transactions (always `release()` in `finally`).
- **Migrations:** `scripts/migrate.ts` (run via `tsx --env-file-if-exists=.env`) applies `db/migrations/NNN_name.sql` in name order, each in its own transaction, and records them in `schema_migrations`. Never edit an applied migration; add a new numbered file. `001_init.sql` defines a `set_updated_at()` trigger function for `updated_at` columns. Scripts import `src/lib/db.ts` by relative path (no `@/` alias outside Next/Vitest).

## Conventions

- Every table has `user_id`, and every query and action filters by the current user (`getCurrentUser()` from `lib/auth.ts`; it redirects to `/login` when there is no session and reads headers, so call it inside `<Suspense>`). Feature tables reference users with `user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE`.
- Money is integer cents plus a `currency` column, never floats. Timestamps are `timestamptz` in UTC.
- Config comes only from env vars (`DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`); add new ones to `.env.example`.
- Cache Components: anything that reads request data (cookies, session, `usePathname`, uncached DB reads) must sit inside `<Suspense>` or be marked dynamic. See `node_modules/next/dist/docs/` before using unfamiliar Next APIs.
- Type layout props explicitly (`{ children: ReactNode }`) rather than Next's generated `LayoutProps`, so `tsc` passes before the first `next dev`.
