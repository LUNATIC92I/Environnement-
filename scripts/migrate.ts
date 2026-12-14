/**
 * Applique le schéma de base de données (idempotent).
 * Usage : npm run db:migrate   |   npm run db:migrate -- --reset (supprime tout)
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { Client } from "pg";

async function main() {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  if (process.argv.includes("--reset")) {
    console.log("Suppression des tables existantes…");
    await client.query(`DROP TABLE IF EXISTS messages, documents, media, stats, projects, events, news, domains, pages, menu_items, minister, settings, audit_log, login_attempts, users CASCADE`);
  }
  const sql = await readFile(path.resolve("db/schema.sql"), "utf8");
  await client.query(sql);
  await client.end();
  console.log("✓ Schéma appliqué.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
