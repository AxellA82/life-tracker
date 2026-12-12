import { readdirSync } from "node:fs";

/** Migration files in apply order: `NNN_name.sql`, sorted by name. */
export function listMigrationFiles(dir: string): string[] {
  return readdirSync(dir)
    .filter((f) => /^\d+_.+\.sql$/.test(f))
    .sort();
}

/** Files that are on disk but not yet recorded in `schema_migrations`. */
export function pendingMigrations(files: string[], applied: Iterable<string>): string[] {
  const done = new Set(applied);
  return files.filter((f) => !done.has(f));
}
