import "server-only";
import { query, queryOne } from "../db";
import { slugify } from "../format";
import { saveDocument, saveImage } from "../storage";
import type { Entity, Field } from "./entities";

/* ---------------------------------------------------------------------
 * Moteur CRUD générique : lecture paginée, chargement d'un enregistrement
 * et conversion sécurisée des données de formulaire.
 * ------------------------------------------------------------------- */

const PER_PAGE = 20;

function selectList(entity: Entity) {
  if (entity.table === "users") return "SELECT id, name, email, role, active, last_login_at, created_at FROM users t";
  if (entity.table === "menu_items") return "SELECT t.*, p.label AS parent_label FROM menu_items t LEFT JOIN menu_items p ON p.id = t.parent_id";
  return `SELECT t.* FROM ${entity.table} t`;
}

export async function listRows(entity: Entity, params: { q?: string; page?: number; filters?: Record<string, string> }) {
  const where: string[] = [];
  const values: unknown[] = [];
  if (params.q) {
    values.push(`%${params.q}%`);
    where.push(`(${entity.search.map((c) => `unaccent(COALESCE(t.${c}::text, '')) ILIKE unaccent($${values.length})`).join(" OR ")})`);
  }
  for (const f of entity.filters ?? []) {
    const v = params.filters?.[f.name];
    if (v && v in f.options) {
      values.push(v);
      where.push(`t.${f.name} = $${values.length}`);
    }
  }
  const page = Math.max(1, params.page ?? 1);
  const w = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const [rows, total] = await Promise.all([
    query(`${selectList(entity)} ${w} ORDER BY ${entity.orderBy} LIMIT ${PER_PAGE} OFFSET ${(page - 1) * PER_PAGE}`, values),
    queryOne<{ n: string }>(`SELECT COUNT(*) AS n FROM ${entity.table} t ${w}`, values),
  ]);
  const count = Number(total?.n ?? 0);
  return { rows, total: count, pages: Math.max(1, Math.ceil(count / PER_PAGE)), page };
}

export async function getRow(entity: Entity, id: number) {
  if (entity.table === "users") return queryOne("SELECT id, name, email, role, active, last_login_at FROM users WHERE id = $1", [id]);
  return queryOne(`SELECT * FROM ${entity.table} WHERE id = $1`, [id]);
}

export type FieldErrors = Record<string, string>;

/** Date/heure saisie (heure de N'Djamena, UTC+1) vers Date. */
function parseLocalDateTime(v: string) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v)) return null;
  const d = new Date(`${v}:00+01:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}

const SAFE_IMAGE = /^\/(images|media)\/[\w\-./]+\.(webp|jpe?g|png|avif)$/i;

/**
 * Convertit et valide les champs d'un formulaire selon la configuration.
 * Renvoie les valeurs prêtes à être enregistrées ou la liste des erreurs.
 */
export async function parseFields(fields: Field[], form: FormData, opts: { isNew: boolean; current?: Record<string, unknown> | null }) {
  const data: Record<string, unknown> = {};
  const errors: FieldErrors = {};

  for (const f of fields) {
    if (f.createOnly && !opts.isNew) continue;
    const raw = form.get(f.name);
    const str = typeof raw === "string" ? raw.trim() : "";

    switch (f.type) {
      case "boolean":
        data[f.name] = raw === "on";
        break;
      case "number": {
        if (!str) {
          if (f.required) errors[f.name] = "Champ obligatoire.";
          data[f.name] = f.default !== undefined && f.name === "position" ? Number(f.default) : null;
        } else if (!/^-?\d+([.,]\d+)?$/.test(str)) errors[f.name] = "Nombre invalide.";
        else data[f.name] = Number(str.replace(",", "."));
        break;
      }
      case "select":
        if (!str) {
          if (f.required) errors[f.name] = "Sélection obligatoire.";
          data[f.name] = null;
        } else if (!f.options || !(str in f.options)) errors[f.name] = "Valeur non autorisée.";
        else data[f.name] = str;
        break;
      case "date":
        if (!str) {
          if (f.required) errors[f.name] = "Date obligatoire.";
          data[f.name] = null;
        } else if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) errors[f.name] = "Date invalide.";
        else data[f.name] = str;
        break;
      case "datetime":
        if (!str) {
          if (f.required) errors[f.name] = "Date et heure obligatoires.";
          data[f.name] = null;
        } else {
          const d = parseLocalDateTime(str);
          if (!d) errors[f.name] = "Date et heure invalides.";
          else data[f.name] = d;
        }
        break;
      case "parent":
        if (!str) data[f.name] = null;
        else if (!/^\d+$/.test(str)) errors[f.name] = "Valeur invalide.";
        else data[f.name] = Number(str);
        break;
      case "image": {
        const file = form.get(`${f.name}__file`);
        if (form.get(`${f.name}__remove`) === "on") data[f.name] = null;
        else if (file instanceof File && file.size > 0) {
          try {
            data[f.name] = await saveImage(file);
          } catch (e) {
            errors[f.name] = (e as Error).message;
          }
        } else if (str) {
          if (!SAFE_IMAGE.test(str)) errors[f.name] = "Chemin d'image invalide.";
          else data[f.name] = str;
        } else data[f.name] = null;
        if (f.required && !data[f.name] && !errors[f.name]) errors[f.name] = "Image obligatoire.";
        break;
      }
      case "document": {
        const file = form.get(`${f.name}__file`);
        if (file instanceof File && file.size > 0) {
          try {
            const saved = await saveDocument(file);
            data[f.name] = saved.path;
            data.file_size = saved.size;
            data.file_format = saved.format;
          } catch (e) {
            errors[f.name] = (e as Error).message;
          }
        } else if (opts.current?.[f.name]) {
          // Conservation du fichier existant.
        } else if (f.required) errors[f.name] = "Fichier obligatoire.";
        break;
      }
      case "password":
        // Traité spécifiquement par l'action de sauvegarde des utilisateurs.
        break;
      default: {
        // text, textarea, markdown, slug, email, url
        if (!str) {
          if (f.required) errors[f.name] = "Champ obligatoire.";
          // Les zones de texte vides sont enregistrées comme chaîne vide (colonnes NOT NULL).
          data[f.name] = ["markdown", "textarea", "slug"].includes(f.type) || f.required ? "" : null;
          break;
        }
        if (f.max && str.length > (f.type === "markdown" ? 60000 : f.max)) {
          errors[f.name] = `${f.max} caractères maximum.`;
          break;
        }
        if (f.type === "slug") {
          const s = slugify(str);
          if (!s) errors[f.name] = "Adresse invalide.";
          else data[f.name] = s;
        } else if (f.type === "email") {
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(str)) errors[f.name] = "Adresse électronique invalide.";
          else data[f.name] = str.toLowerCase();
        } else if (f.type === "url") {
          if (!/^(\/[^\s]*|#[\w-]*|https?:\/\/[^\s]+)$/i.test(str)) errors[f.name] = "Lien invalide : commencez par « / » ou « https:// ».";
          else data[f.name] = str;
        } else data[f.name] = str;
      }
    }
  }
  return { data, errors };
}

/** Garantit l'unicité d'un slug dans une table (suffixe -2, -3…). */
export async function uniqueSlug(table: "news" | "projects", base: string, excludeId?: number) {
  let slug = base || "publication";
  for (let i = 2; i < 200; i++) {
    const hit = await queryOne(`SELECT 1 FROM ${table} WHERE slug = $1 AND id <> $2`, [slug, excludeId ?? 0]);
    if (!hit) return slug;
    slug = `${base}-${i}`;
  }
  return `${base}-${Date.now()}`;
}

/** INSERT ou UPDATE paramétré à partir d'un objet de colonnes validées. */
export async function persist(table: string, data: Record<string, unknown>, id?: number) {
  const cols = Object.keys(data).filter((c) => /^[a-z_]+$/.test(c));
  const vals = cols.map((c) => data[c]);
  const touch = ["news", "pages", "projects", "users"].includes(table) ? ", updated_at = NOW()" : "";
  if (id) {
    if (!cols.length) return id;
    await query(`UPDATE ${table} SET ${cols.map((c, i) => `${c} = $${i + 1}`).join(", ")}${touch} WHERE id = $${cols.length + 1}`, [...vals, id]);
    return id;
  }
  const row = await queryOne<{ id: number }>(`INSERT INTO ${table} (${cols.join(", ")}) VALUES (${cols.map((_, i) => `$${i + 1}`).join(", ")}) RETURNING id`, vals);
  return row!.id;
}
