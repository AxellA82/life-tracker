import { Pool, type QueryResultRow } from "pg";

function createPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set. Copy .env.example to .env.");
  }
  return new Pool({ connectionString });
}

// Reuse one pool across hot reloads in dev, otherwise each reload leaks connections.
const globalForDb = globalThis as unknown as { pgPool?: Pool };

export function getPool(): Pool {
  globalForDb.pgPool ??= createPool();
  return globalForDb.pgPool;
}

/** Run a parameterized query (`$1, $2, …`) and return the rows. */
export async function query<T extends QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  const result = await getPool().query<T>(text, params);
  return result.rows;
}
