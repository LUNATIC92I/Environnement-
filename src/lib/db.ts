import { Pool, type QueryResultRow } from "pg";

/**
 * Pool de connexions PostgreSQL partagé. En développement, le pool est
 * conservé sur l'objet global pour survivre au rechargement à chaud.
 */
const globalForDb = globalThis as unknown as { __pgPool?: Pool };

export const pool =
  globalForDb.__pgPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: Number(process.env.DATABASE_POOL_SIZE ?? 10),
  });

if (process.env.NODE_ENV !== "production") globalForDb.__pgPool = pool;

/** Exécute une requête paramétrée et renvoie toutes les lignes. */
export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  const res = await pool.query<T>(text, params);
  return res.rows;
}

/** Exécute une requête paramétrée et renvoie la première ligne ou null. */
export async function queryOne<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] ?? null;
}
