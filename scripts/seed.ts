/**
 * Alimente la base avec le contenu éditorial et les données de démonstration.
 * Les contenus existants (hors utilisateurs, messages et journal) sont remplacés.
 * Usage : npm run db:seed
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { Client } from "pg";
import bcrypt from "bcryptjs";
import { ministerePages } from "../db/seed/pages-ministere";
import { environnementPages } from "../db/seed/pages-environnement";
import { pecheDdPages } from "../db/seed/pages-peche-dd";
import * as D from "../db/seed/data";
import { makePdf } from "./pdf";
import { DOCUMENT_CATEGORIES } from "../src/lib/taxonomy";

async function main() {
  const db = new Client({ connectionString: process.env.DATABASE_URL });
  await db.connect();
  await db.query("BEGIN");
  try {
    await db.query("TRUNCATE settings, minister, menu_items, pages, domains, news, events, projects, stats, media, documents RESTART IDENTITY CASCADE");

    for (const [k, v] of Object.entries(D.settings)) await db.query("INSERT INTO settings (key, value) VALUES ($1, $2)", [k, v]);

    const m = D.minister;
    await db.query(
      "INSERT INTO minister (id, full_name, title, photo, message_title, message_excerpt, message_body, biography, is_placeholder) VALUES (1, $1, $2, $3, $4, $5, $6, $7, TRUE)",
      [m.full_name, m.title, m.photo, m.message_title, m.message_excerpt, m.message_body, m.biography],
    );

    let pos = 0;
    for (const [lbl, href, desc, children] of D.menu) {
      const { rows } = await db.query("INSERT INTO menu_items (label, href, description, position) VALUES ($1, $2, $3, $4) RETURNING id", [lbl, href, desc ?? null, pos++]);
      let cpos = 0;
      for (const [cl, ch, cd] of children ?? []) {
        await db.query("INSERT INTO menu_items (parent_id, label, href, description, position) VALUES ($1, $2, $3, $4, $5)", [rows[0].id, cl, ch, cd ?? null, cpos++]);
      }
    }

    const pages = [...ministerePages, ...environnementPages, ...pecheDdPages];
    pages.forEach((p, i) => (p as { position?: number }).position = i);
    for (const [i, p] of pages.entries()) {
      await db.query(
        "INSERT INTO pages (section, slug, title, summary, body, image, aside_title, aside_body, position, is_demo) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)",
        [p.section, p.slug, p.title, p.summary, p.body, p.image ?? null, p.aside_title ?? null, p.aside_body ?? null, i, p.is_demo ?? false],
      );
    }

    for (const [i, [title, text, image, href]] of D.domains.entries()) {
      await db.query("INSERT INTO domains (title, text, image, href, position) VALUES ($1,$2,$3,$4,$5)", [title, text, image, href, i]);
    }

    for (const [i, [lbl, value, unit, desc]] of D.stats.entries()) {
      await db.query("INSERT INTO stats (label, value, unit, description, is_official, position) VALUES ($1,$2,$3,$4,FALSE,$5)", [lbl, value, unit, desc, i]);
    }

    for (const n of D.news) {
      await db.query(
        `INSERT INTO news (slug, title, category, excerpt, body, image, image_credit, location, status, featured, is_demo, published_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,'publie',$9,TRUE,$10)`,
        [n.slug, n.title, n.category, n.excerpt, n.body, n.image, "Photographie d'illustration (Unsplash), à remplacer.", (n as { location?: string }).location ?? null, (n as { featured?: boolean }).featured ?? false, D.daysAgo(n.days)],
      );
    }

    const year = new Date().getFullYear();
    for (const e of D.events) {
      let starts: Date;
      if ("date" in e) {
        const [mm, dd] = e.date.split("-").map(Number);
        starts = new Date(Date.UTC(year, mm - 1, dd, 8));
        if (starts.getTime() < Date.now() - 86400000 * 200) starts = new Date(Date.UTC(year + 1, mm - 1, dd, 8));
      } else starts = D.daysAhead(e.ahead, e.hour);
      await db.query("INSERT INTO events (title, kind, starts_at, location, description, is_demo) VALUES ($1,$2,$3,$4,$5,$6)", [
        e.title,
        e.kind,
        starts,
        e.location,
        e.description,
        e.kind === "agenda",
      ]);
    }

    for (const [i, p] of D.projects.entries()) {
      await db.query(
        `INSERT INTO projects (slug, title, theme, summary, context, objectives, zone, partners, activities, results, status, period, image, position, is_demo)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,TRUE)`,
        [p.slug, p.title, p.theme, p.summary, p.context, p.objectives, p.zone, p.partners, p.activities, p.results, p.status, p.period, p.image, i],
      );
    }

    for (const [i, [title, caption, cat, src]] of D.photos.entries()) {
      await db.query("INSERT INTO media (kind, title, caption, category, src, credit, position, is_demo) VALUES ('photo',$1,$2,$3,$4,'Unsplash (illustration)',$5,TRUE)", [title, caption, cat, src, i]);
    }
    for (const [i, [title, caption, cat, src]] of D.videos.entries()) {
      await db.query("INSERT INTO media (kind, title, caption, category, src, position, is_demo) VALUES ('video',$1,$2,$3,$4,$5,TRUE)", [title, caption, cat, src, i]);
    }

    const docDir = path.resolve("public/documents");
    await mkdir(docDir, { recursive: true });
    for (const [i, [title, cat, desc, kb]] of D.documents.entries()) {
      const file = `modele-${String(i + 1).padStart(2, "0")}.pdf`;
      const pdf = makePdf(title, DOCUMENT_CATEGORIES[cat], desc, kb);
      await writeFile(path.join(docDir, file), pdf);
      const published = new Date(Date.now() - (i * 41 + 10) * 86400000);
      await db.query(
        "INSERT INTO documents (title, category, description, reference, published_on, file_path, file_format, file_size, is_demo) VALUES ($1,$2,$3,$4,$5,$6,'PDF',$7,TRUE)",
        [title, cat, desc, "Référence à renseigner", published, `/documents/${file}`, pdf.length],
      );
    }

    // Compte administrateur initial (créé une seule fois).
    const email = (process.env.SEED_ADMIN_EMAIL ?? "admin@environnement.gouv.td").toLowerCase();
    const exists = await db.query("SELECT 1 FROM users WHERE email = $1", [email]);
    if (!exists.rowCount) {
      const pw = process.env.SEED_ADMIN_PASSWORD ?? "ChangezMoi!2026";
      await db.query("INSERT INTO users (name, email, password_hash, role) VALUES ($1,$2,$3,'administrateur')", ["Administrateur du portail", email, await bcrypt.hash(pw, 12)]);
      console.log(`✓ Compte administrateur créé : ${email} (mot de passe défini par SEED_ADMIN_PASSWORD, à changer dès la première connexion)`);
    }

    await db.query("COMMIT");
    console.log(`✓ Contenus initiaux chargés : ${pages.length} pages, ${D.news.length} actualités, ${D.projects.length} projets, ${D.documents.length} documents, ${D.photos.length} photos.`);
  } catch (e) {
    await db.query("ROLLBACK");
    throw e;
  } finally {
    await db.end();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
