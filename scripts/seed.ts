import { readFileSync } from "node:fs";
import path from "node:path";
import { getPool } from "../src/lib/db";

async function main() {
  const pool = getPool();
  try {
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
