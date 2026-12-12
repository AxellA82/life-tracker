# life-tracker

Personal life planner: notes, an expense/income tracker with charts, and a calendar with reminders.
Next.js + TypeScript + PostgreSQL. Work in progress.

## How this was built

Built with Claude Code as an AI pair programmer.
I planned the features and milestones, chose the tech stack, and tested each
milestone against its goals; Claude wrote most of the implementation.
`CLAUDE.md` holds the project conventions Claude follows.

## Run locally

Requires Node 24+ and Docker.

```bash
npm install
npm run dev:all
```

`dev:all` creates `.env` from `.env.example` if it's missing, starts Postgres in Docker,
applies migrations, loads seed data and starts the dev server. After the first run,
`npm run dev` is enough while the database container is running.

Open http://localhost:3000.

### The database container

Postgres runs in Docker, defined in `docker-compose.yml`. `npm run db:up` runs
`docker compose up -d --wait`:

- `-d` (detached) starts the container in the background, so the terminal is free
  and the database keeps running after the command returns.
- `--wait` makes the command wait until Postgres passes its health check
  (`pg_isready`), so migrations never run against a database that is still starting.

The data lives in a Docker volume (`pgdata`), so it survives container restarts. Useful commands:

| Command                  | Effect                                                    |
| ------------------------ | --------------------------------------------------------- |
| `docker compose ps`      | Show whether the database container is running            |
| `docker compose stop`    | Stop the container; data is kept                          |
| `docker compose down`    | Remove the container; data is kept in the volume          |
| `docker compose down -v` | Remove the container **and the volume: deletes all data** |
| `docker compose logs db` | Show Postgres logs                                        |

Postgres listens on port 5432. If that port is taken, add `DB_PORT=5433` to `.env`
(Docker Compose reads it automatically) and change the port in `DATABASE_URL` to match.

## Scripts

| Command                                   | What it does                                                          |
| ----------------------------------------- | --------------------------------------------------------------------- |
| `npm run dev:all`                         | Set up `.env`, start Postgres, migrate, seed and start the dev server |
| `npm run dev`                             | Start the dev server                                                  |
| `npm run check`                           | Lint, typecheck, format check and tests in one go                     |
| `npm run db:up`                           | Start Postgres and wait until it's ready                              |
| `npm run db:migrate`                      | Apply new files in `db/migrations/`                                   |
| `npm run db:seed`                         | Load `db/seed.sql`                                                    |
| `npm test`                                | Run Vitest unit tests                                                 |
| `npm run lint` / `npm run typecheck`      | ESLint / `tsc --noEmit`                                               |
| `npm run format` / `npm run format:check` | Prettier                                                              |
