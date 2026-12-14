"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { audit, authenticate, endSession, hashPassword, passwordProblems, requireUser, startSession } from "@/lib/auth";
import { query, queryOne } from "@/lib/db";
import { can } from "@/lib/permissions";
import { getEntity } from "@/lib/admin/entities";
import { getRow, parseFields, persist, uniqueSlug } from "@/lib/admin/crud";
import { slugify } from "@/lib/format";
import { deleteMedia, saveImage } from "@/lib/storage";
import bcrypt from "bcryptjs";
import { SETTING_KEYS } from "@/lib/admin/settings";

export type FormState = { ok: boolean; message: string; errors?: Record<string, string> };

/** Invalide le cache de l'ensemble du site public après une modification. */
function refreshSite() {
  revalidatePath("/", "layout");
}

/* Authentification ---------------------------------------------------- */

const loginSchema = z.object({
  email: z.string().trim().email("Adresse électronique invalide.").max(160),
  password: z.string().min(1, "Mot de passe obligatoire.").max(200),
});

export async function login(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };
  const res = await authenticate(parsed.data.email, parsed.data.password);
  if ("error" in res) return { ok: false, message: res.error ?? "Connexion impossible." };
  await startSession(res.user);
  const next = String(form.get("next") ?? "");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/connexion");
}

/* Contenus génériques ------------------------------------------------- */

export async function saveEntity(entityKey: string, id: number | null, _prev: FormState, form: FormData): Promise<FormState> {
  const entity = getEntity(entityKey);
  if (!entity) return { ok: false, message: "Type de contenu inconnu." };
  const user = await requireUser(entity.permission);
  const isNew = id === null;
  if (isNew && entity.readOnly) return { ok: false, message: "Création non autorisée pour ce type de contenu." };

  const current = isNew ? null : await getRow(entity, id);
  if (!isNew && !current) return { ok: false, message: "Élément introuvable." };

  const { data, errors } = await parseFields(entity.fields, form, { isNew, current });

  // Règles spécifiques -------------------------------------------------
  if (entity.table === "news" || entity.table === "projects") {
    const base = (data.slug as string) || slugify(String(data.title ?? ""));
    data.slug = await uniqueSlug(entity.table, base, id ?? undefined);
    if (isNew && entity.table === "news") data.author_id = user.id;
  }

  if (entity.table === "media" && data.kind === "photo" && !data.src && !errors.src) errors.src = "Une image est obligatoire pour une photographie.";

  if (entity.table === "menu_items" && data.parent_id) {
    const parent = await queryOne<{ parent_id: number | null }>("SELECT parent_id FROM menu_items WHERE id = $1", [data.parent_id]);
    if (!parent || parent.parent_id !== null || data.parent_id === id) errors.parent_id = "Choisissez une rubrique de premier niveau.";
  }

  if (entity.table === "users") {
    const pw = String(form.get("password") ?? "");
    if (isNew && !pw) errors.password = "Mot de passe obligatoire pour un nouveau compte.";
    if (pw) {
      const issues = passwordProblems(pw);
      if (issues.length) errors.password = `Le mot de passe doit contenir ${issues.join(", ")}.`;
      else data.password_hash = await hashPassword(pw);
    }
    const dup = await queryOne("SELECT 1 FROM users WHERE email = $1 AND id <> $2", [data.email, id ?? 0]);
    if (dup) errors.email = "Cette adresse est déjà utilisée.";
    if (!isNew && id === user.id && (data.role !== "administrateur" || data.active === false)) {
      errors.role = "Vous ne pouvez pas retirer vos propres droits d'administration ni désactiver votre compte.";
    }
    if (!isNew && current && (current.role !== data.role || data.active === false || data.password_hash)) {
      // Invalide les sessions ouvertes de cet utilisateur.
      data.token_version = Number((await queryOne<{ token_version: number }>("SELECT token_version FROM users WHERE id = $1", [id]))?.token_version ?? 0) + 1;
    }
  }

  if (Object.keys(errors).length) return { ok: false, message: "Le formulaire contient des erreurs.", errors };

  let savedId: number;
  try {
    savedId = await persist(entity.table, data, id ?? undefined);
  } catch (e) {
    const err = e as { code?: string };
    if (err.code === "23505") return { ok: false, message: "Un élément avec la même adresse existe déjà.", errors: { slug: "Adresse déjà utilisée." } };
    console.error(e);
    return { ok: false, message: "L'enregistrement a échoué. Veuillez réessayer." };
  }

  // Remplacement d'un fichier : suppression de l'ancien.
  for (const f of entity.fields) {
    if ((f.type === "image" || f.type === "document") && current && current[f.name] !== data[f.name] && data[f.name] !== undefined) {
      await deleteMedia(current[f.name] as string | null);
    }
  }

  await audit(user.id, isNew ? "création" : "modification", entity.table, String(savedId), String(data[entity.titleField] ?? ""));
  refreshSite();
  if (isNew) redirect(`/admin/${entity.key}/${savedId}?cree=1`);
  return { ok: true, message: "Modifications enregistrées." };
}

export async function deleteEntity(entityKey: string, id: number) {
  const entity = getEntity(entityKey);
  if (!entity) return;
  const user = await requireUser(entity.permission);
  if (entity.table === "users") {
    if (id === user.id) redirect(`/admin/${entity.key}?erreur=self`);
    const admins = await queryOne<{ n: string }>("SELECT COUNT(*) AS n FROM users WHERE role = 'administrateur' AND active AND id <> $1", [id]);
    if (Number(admins?.n ?? 0) < 1) redirect(`/admin/${entity.key}?erreur=dernier-admin`);
  }
  const row = await getRow(entity, id);
  if (!row) redirect(`/admin/${entity.key}`);
  await query(`DELETE FROM ${entity.table} WHERE id = $1`, [id]);
  for (const f of entity.fields) if (f.type === "image" || f.type === "document") await deleteMedia(row[f.name] as string | null);
  await audit(user.id, "suppression", entity.table, String(id), String(row[entity.titleField] ?? ""));
  refreshSite();
  redirect(`/admin/${entity.key}?supprime=1`);
}

/* Ministre ------------------------------------------------------------ */

const ministerSchema = z.object({
  full_name: z.string().trim().min(2, "Nom obligatoire.").max(160),
  title: z.string().trim().min(2, "Fonction obligatoire.").max(200),
  message_title: z.string().trim().min(5, "Titre du message obligatoire.").max(300),
  message_excerpt: z.string().trim().min(20, "Extrait trop court.").max(2000),
  message_body: z.string().trim().min(20, "Message trop court.").max(60000),
  biography: z.string().trim().min(10, "Biographie trop courte.").max(60000),
});

export async function saveMinister(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser("minister");
  const parsed = ministerSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    parsed.error.issues.forEach((i) => (errors[String(i.path[0])] ??= i.message));
    return { ok: false, message: "Le formulaire contient des erreurs.", errors };
  }
  const current = await queryOne<{ photo: string | null }>("SELECT photo FROM minister WHERE id = 1");
  let photo = current?.photo ?? null;
  const file = form.get("photo__file");
  try {
    if (form.get("photo__remove") === "on") photo = null;
    else if (file instanceof File && file.size > 0) photo = await saveImage(file);
  } catch (e) {
    return { ok: false, message: (e as Error).message, errors: { photo: (e as Error).message } };
  }
  if (photo !== current?.photo) await deleteMedia(current?.photo);
  const d = parsed.data;
  await query(
    `INSERT INTO minister (id, full_name, title, photo, message_title, message_excerpt, message_body, biography, is_placeholder, updated_at)
     VALUES (1, $1, $2, $3, $4, $5, $6, $7, $8, NOW())
     ON CONFLICT (id) DO UPDATE SET full_name = $1, title = $2, photo = $3, message_title = $4, message_excerpt = $5, message_body = $6, biography = $7, is_placeholder = $8, updated_at = NOW()`,
    [d.full_name, d.title, photo, d.message_title, d.message_excerpt, d.message_body, d.biography, form.get("is_placeholder") === "on"],
  );
  await audit(user.id, "modification", "minister", "1");
  refreshSite();
  return { ok: true, message: "Informations du ministre enregistrées." };
}

/* Paramètres institutionnels ------------------------------------------ */



export async function saveSettings(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser("settings");
  const errors: Record<string, string> = {};
  const values: Record<string, string> = {};
  for (const k of SETTING_KEYS) {
    const v = String(form.get(k) ?? "").trim();
    if (v.length > 1000) errors[k] = "1 000 caractères maximum.";
    if (k.startsWith("social_") && v && !/^https:\/\/[^\s]+$/.test(v)) errors[k] = "Adresse https:// attendue.";
    if ((k === "map_lat" || k === "map_lon") && v && !/^-?\d{1,3}(\.\d+)?$/.test(v)) errors[k] = "Coordonnée décimale attendue.";
    if (k === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) errors[k] = "Adresse électronique invalide.";
    if (["site_name", "hero_title"].includes(k) && !v) errors[k] = "Champ obligatoire.";
    values[k] = v;
  }
  if (Object.keys(errors).length) return { ok: false, message: "Le formulaire contient des erreurs.", errors };
  for (const [k, v] of Object.entries(values)) {
    await query("INSERT INTO settings (key, value, updated_at) VALUES ($1, $2, NOW()) ON CONFLICT (key) DO UPDATE SET value = $2, updated_at = NOW()", [k, v]);
  }
  await query("INSERT INTO settings (key, value) VALUES ('contact_placeholder', $1) ON CONFLICT (key) DO UPDATE SET value = $1", [form.get("contact_placeholder") === "on" ? "1" : "0"]);
  await audit(user.id, "modification", "settings", null);
  refreshSite();
  return { ok: true, message: "Paramètres enregistrés." };
}

/* Compte personnel ---------------------------------------------------- */

export async function changePassword(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const currentPw = String(form.get("current") ?? "");
  const next = String(form.get("next") ?? "");
  const confirm = String(form.get("confirm") ?? "");
  const row = await queryOne<{ password_hash: string; token_version: number }>("SELECT password_hash, token_version FROM users WHERE id = $1", [user.id]);
  if (!row || !(await bcrypt.compare(currentPw, row.password_hash))) return { ok: false, message: "Mot de passe actuel incorrect.", errors: { current: "Mot de passe incorrect." } };
  const issues = passwordProblems(next);
  if (issues.length) return { ok: false, message: "Mot de passe trop faible.", errors: { next: `Doit contenir ${issues.join(", ")}.` } };
  if (next !== confirm) return { ok: false, message: "Les mots de passe ne correspondent pas.", errors: { confirm: "Confirmation différente." } };
  await query("UPDATE users SET password_hash = $1, token_version = token_version + 1, updated_at = NOW() WHERE id = $2", [await hashPassword(next), user.id]);
  await startSession({ ...user, token_version: row.token_version + 1 });
  await audit(user.id, "changement de mot de passe", "users", String(user.id));
  return { ok: true, message: "Mot de passe modifié. Vos autres sessions ont été fermées." };
}

/** Vérifie une permission sans redirection (pour l'affichage conditionnel). */
export async function hasPermission(permission: Parameters<typeof can>[1]) {
  const user = await requireUser();
  return can(user.role, permission);
}
