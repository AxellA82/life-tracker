import { readFileSync } from "node:fs";
import path from "node:path";
import { hashPassword } from "better-auth/crypto";
import type { Pool } from "pg";
import { DEMO_USER } from "../src/features/auth/demo";
import { getPool } from "../src/lib/db";

/** Creates the demo account (user + credential account) if it doesn't exist yet. */
async function seedDemoUser(pool: Pool) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rowCount } = await client.query(
      `INSERT INTO "user" (id, name, email, "emailVerified")
       VALUES ($1, $2, $3, true)
       ON CONFLICT DO NOTHING`,
      [DEMO_USER.id, DEMO_USER.name, DEMO_USER.email],
    );
    if (rowCount) {
      await client.query(
        `INSERT INTO account (id, "accountId", "providerId", "userId", password, "updatedAt")
         VALUES ($1, $2, 'credential', $2, $3, now())`,
        [`${DEMO_USER.id}-credential`, DEMO_USER.id, await hashPassword(DEMO_USER.password)],
      );
      console.log(`Created demo account ${DEMO_USER.email}.`);
    }
    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

async function main() {
  const pool = getPool();
  try {
    await seedDemoUser(pool);
    const sql = readFileSync(path.join(__dirname, "..", "db", "seed.sql"), "utf8");
    await pool.query(sql);
    console.log("Seed complete.");
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
