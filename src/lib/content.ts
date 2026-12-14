import "server-only";
import { cache } from "react";
import { query, queryOne } from "./db";
import { DOCUMENT_GROUPS } from "./taxonomy";

/* ---------------------------------------------------------------------
 * Couche d'accès aux contenus publics. Toutes les requêtes sont
 * paramétrées ; seuls les contenus publiés sont exposés.
 * ------------------------------------------------------------------- */

export type Settings = Record<string, string>;

export type MenuItem = {
  id: number;
  parent_id: number | null;
  label: string;
  href: string;
  description: string | null;
  position: number;
  children: MenuItem[];
};

export type Page = {
  id: number;
  section: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  image: string | null;
  aside_title: string | null;
  aside_body: string | null;
  is_demo: boolean;
  updated_at: Date;
};

export type News = {
  id: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  body: string;
  image: string | null;
  image_credit: string | null;
  location: string | null;
  featured: boolean;
  is_demo: boolean;
  published_at: Date;
  updated_at: Date;
};

export type EventItem = {
  id: number;
  title: string;
  kind: "agenda" | "evenement";
  starts_at: Date;
  ends_at: Date | null;
  location: string | null;
  description: string;
  is_demo: boolean;
};

export type Project = {
  id: number;
  slug: string;
  title: string;
  theme: string;
  summary: string;
  context: string;
  objectives: string;
  zone: string;
  partners: string;
  activities: string;
  results: string;
  status: string;
  period: string | null;
  image: string | null;
  is_demo: boolean;
  updated_at: Date;
};

export type Stat = {
  id: number;
  label: string;
  value: string | null;
  unit: string | null;
  description: string | null;
  source: string | null;
  year: number | null;
  is_official: boolean;
};

export type Media = {
  id: number;
  kind: "photo" | "video";
  title: string;
  caption: string | null;
  category: string;
  src: string | null;
  video_url: string | null;
  credit: string | null;
  taken_at: Date | null;
  is_demo: boolean;
};

export type DocumentItem = {
  id: number;
  title: string;
  category: string;
  description: string;
  reference: string | null;
  published_on: Date;
  file_path: string;
  file_format: string;
  file_size: number;
  downloads: number;
  is_demo: boolean;
};

export type Domain = { id: number; title: string; text: string; image: string; href: string };

export type Minister = {
  full_name: string;
  title: string;
  photo: string | null;
  message_title: string;
  message_excerpt: string;
  message_body: string;
  biography: string;
  is_placeholder: boolean;
};

/* Paramètres ---------------------------------------------------------- */
export const getSettings = cache(async (): Promise<Settings> => {
  const rows = await query<{ key: string; value: string }>("SELECT key, value FROM settings");
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
});

/* Menu ---------------------------------------------------------------- */
export const getMenu = cache(async (): Promise<MenuItem[]> => {
  const rows = await query<Omit<MenuItem, "children">>(
    "SELECT id, parent_id, label, href, description, position FROM menu_items WHERE visible = TRUE ORDER BY position, id",
  );
  const byId = new Map<number, MenuItem>();
  rows.forEach((r) => byId.set(r.id, { ...r, children: [] }));
  const roots: MenuItem[] = [];
  byId.forEach((item) => {
    if (item.parent_id && byId.has(item.parent_id)) byId.get(item.parent_id)!.children.push(item);
    else if (!item.parent_id) roots.push(item);
  });
  return roots;
});

/** Entrée de menu de premier niveau correspondant à un chemin (/environnement). */
export async function getMenuSection(path: string) {
  const menu = await getMenu();
  return menu.find((m) => m.href === path) ?? null;
}

/* Pages --------------------------------------------------------------- */
export const getPage = cache(async (section: string, slug: string) =>
  queryOne<Page>("SELECT * FROM pages WHERE section = $1 AND slug = $2 AND published = TRUE", [section, slug]),
);

export async function getSectionPages(section: string) {
  return query<Page>("SELECT * FROM pages WHERE section = $1 AND slug <> 'index' AND published = TRUE ORDER BY position, id", [section]);
}

/* Ministre ------------------------------------------------------------ */
export const getMinister = cache(async () => queryOne<Minister>("SELECT * FROM minister WHERE id = 1"));

/* Domaines ------------------------------------------------------------ */
export async function getDomains() {
  return query<Domain>("SELECT * FROM domains ORDER BY position, id");
}

/* Actualités ---------------------------------------------------------- */
export type NewsFilter = { category?: string; q?: string; exclude?: string[]; limit?: number; offset?: number };

function newsWhere(f: NewsFilter) {
  const where = ["status = 'publie'", "published_at <= NOW()"];
  const params: unknown[] = [];
  if (f.category) {
    params.push(f.category);
    where.push(`category = $${params.length}`);
  }
  if (f.exclude?.length) {
    params.push(f.exclude);
    where.push(`category <> ALL($${params.length})`);
  }
  if (f.q) {
    params.push(`%${f.q}%`);
    where.push(`(unaccent(title) ILIKE unaccent($${params.length}) OR unaccent(excerpt) ILIKE unaccent($${params.length}) OR unaccent(body) ILIKE unaccent($${params.length}))`);
  }
  return { sql: where.join(" AND "), params };
}

export async function listNews(f: NewsFilter = {}) {
  const { sql, params } = newsWhere(f);
  const limit = Math.min(f.limit ?? 12, 50);
  const offset = Math.max(f.offset ?? 0, 0);
  const [rows, total] = await Promise.all([
    query<News>(`SELECT * FROM news WHERE ${sql} ORDER BY featured DESC, published_at DESC LIMIT ${limit} OFFSET ${offset}`, params),
    queryOne<{ n: string }>(`SELECT COUNT(*) AS n FROM news WHERE ${sql}`, params),
  ]);
  return { rows, total: Number(total?.n ?? 0) };
}

export async function latestNews(limit = 4, exclude: string[] = ["discours"]) {
  return query<News>(
    "SELECT * FROM news WHERE status = 'publie' AND published_at <= NOW() AND category <> ALL($1) ORDER BY published_at DESC LIMIT $2",
    [exclude, limit],
  );
}

export const getNews = cache(async (slug: string) =>
  queryOne<News>("SELECT * FROM news WHERE slug = $1 AND status = 'publie' AND published_at <= NOW()", [slug]),
);

export async function relatedNews(item: News, limit = 3) {
  return query<News>(
    `SELECT * FROM news WHERE status = 'publie' AND published_at <= NOW() AND id <> $1
     ORDER BY (category = $2) DESC, published_at DESC LIMIT $3`,
    [item.id, item.category, limit],
  );
}

export async function newsCategoryCounts() {
  const rows = await query<{ category: string; n: string }>(
    "SELECT category, COUNT(*) AS n FROM news WHERE status = 'publie' AND published_at <= NOW() GROUP BY category",
  );
  return Object.fromEntries(rows.map((r) => [r.category, Number(r.n)]));
}

/* Agenda -------------------------------------------------------------- */
export async function listEvents(kind?: "agenda" | "evenement", upcomingOnly = false) {
  const where = ["published = TRUE"];
  const params: unknown[] = [];
  if (kind) {
    params.push(kind);
    where.push(`kind = $${params.length}`);
  }
  if (upcomingOnly) where.push("COALESCE(ends_at, starts_at) >= NOW() - INTERVAL '1 day'");
  return query<EventItem>(`SELECT * FROM events WHERE ${where.join(" AND ")} ORDER BY starts_at ${upcomingOnly ? "ASC" : "DESC"}`, params);
}

/* Projets ------------------------------------------------------------- */
export async function listProjects(theme?: string) {
  if (theme) return query<Project>("SELECT * FROM projects WHERE published = TRUE AND theme = $1 ORDER BY position, id", [theme]);
  return query<Project>("SELECT * FROM projects WHERE published = TRUE ORDER BY position, id");
}

export const getProject = cache(async (slug: string) =>
  queryOne<Project>("SELECT * FROM projects WHERE slug = $1 AND published = TRUE", [slug]),
);

/* Statistiques -------------------------------------------------------- */
export async function listStats() {
  return query<Stat>("SELECT * FROM stats ORDER BY position, id");
}

/* Médias -------------------------------------------------------------- */
export async function listMedia(kind: "photo" | "video" = "photo", category?: string) {
  const params: unknown[] = [kind];
  let sql = "SELECT * FROM media WHERE published = TRUE AND kind = $1";
  if (category) {
    params.push(category);
    sql += " AND category = $2";
  }
  return query<Media>(`${sql} ORDER BY position, created_at DESC`, params);
}

/* Documents ----------------------------------------------------------- */
export type DocFilter = { q?: string; categories?: string[]; year?: number; format?: string; sort?: string };

export async function listDocuments(f: DocFilter = {}) {
  const where = ["published = TRUE"];
  const params: unknown[] = [];
  if (f.categories?.length) {
    params.push(f.categories);
    where.push(`category = ANY($${params.length})`);
  }
  if (f.year) {
    params.push(f.year);
    where.push(`EXTRACT(YEAR FROM published_on) = $${params.length}`);
  }
  if (f.format) {
    params.push(f.format.toUpperCase());
    where.push(`file_format = $${params.length}`);
  }
  if (f.q) {
    params.push(`%${f.q}%`);
    where.push(
      `(unaccent(title) ILIKE unaccent($${params.length}) OR unaccent(description) ILIKE unaccent($${params.length}) OR unaccent(COALESCE(reference, '')) ILIKE unaccent($${params.length}))`,
    );
  }
  const order = f.sort === "titre" ? "title ASC" : f.sort === "ancien" ? "published_on ASC" : f.sort === "populaire" ? "downloads DESC" : "published_on DESC";
  return query<DocumentItem>(`SELECT * FROM documents WHERE ${where.join(" AND ")} ORDER BY ${order}, id DESC`, params);
}

export function resolveDocCategories(categorie?: string, groupe?: string) {
  if (groupe && DOCUMENT_GROUPS[groupe]) return DOCUMENT_GROUPS[groupe].categories as string[];
  if (categorie) return categorie.split(",").filter(Boolean);
  return [];
}

export async function documentYears() {
  const rows = await query<{ y: number }>("SELECT DISTINCT EXTRACT(YEAR FROM published_on)::int AS y FROM documents WHERE published = TRUE ORDER BY y DESC");
  return rows.map((r) => r.y);
}

export async function latestDocuments(limit = 5) {
  return query<DocumentItem>("SELECT * FROM documents WHERE published = TRUE ORDER BY published_on DESC, id DESC LIMIT $1", [limit]);
}

/* Recherche globale --------------------------------------------------- */
export type SearchHit = { type: string; title: string; href: string; excerpt: string; date: Date | null };

export async function searchAll(q: string): Promise<SearchHit[]> {
  const like = `%${q}%`;
  const rows = await query<SearchHit>(
    `SELECT * FROM (
       SELECT 'Page' AS type, title,
              CASE WHEN slug = 'index' THEN '/' || section ELSE '/' || section || '/' || slug END AS href,
              summary AS excerpt, updated_at AS date
         FROM pages WHERE published = TRUE AND (unaccent(title) ILIKE unaccent($1) OR unaccent(summary) ILIKE unaccent($1) OR unaccent(body) ILIKE unaccent($1))
       UNION ALL
       SELECT 'Actualité', title, '/actualites/' || slug, excerpt, published_at
         FROM news WHERE status = 'publie' AND published_at <= NOW() AND (unaccent(title) ILIKE unaccent($1) OR unaccent(excerpt) ILIKE unaccent($1) OR unaccent(body) ILIKE unaccent($1))
       UNION ALL
       SELECT 'Projet', title, '/projets/' || slug, summary, updated_at
         FROM projects WHERE published = TRUE AND (unaccent(title) ILIKE unaccent($1) OR unaccent(summary) ILIKE unaccent($1) OR unaccent(objectives) ILIKE unaccent($1))
       UNION ALL
       SELECT 'Document', title, '/documentation', description, published_on::timestamptz
         FROM documents WHERE published = TRUE AND (unaccent(title) ILIKE unaccent($1) OR unaccent(description) ILIKE unaccent($1))
     ) hits ORDER BY date DESC NULLS LAST LIMIT 40`,
    [like],
  );
  return rows.map((r) => (r.type === "Document" ? { ...r, href: `/documentation?q=${encodeURIComponent(r.title)}` } : r));
}
