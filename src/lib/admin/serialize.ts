/** Préparation des valeurs d'un enregistrement pour les champs de formulaire. */
import type { Field } from "./entities";

const pad = (n: number) => String(n).padStart(2, "0");

/** Date → valeur d'un champ datetime-local à l'heure de N'Djamena (UTC+1). */
export function toLocalInput(d: Date) {
  const t = new Date(d.getTime() + 60 * 60 * 1000);
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}T${pad(t.getUTCHours())}:${pad(t.getUTCMinutes())}`;
}

export function toDateInput(d: Date | string) {
  if (typeof d === "string") return d.slice(0, 10);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function serializeRow(fields: Field[], row: Record<string, unknown> | null) {
  const out: Record<string, unknown> = {};
  for (const f of fields) {
    const v = row?.[f.name];
    if (v === undefined) continue;
    if (v instanceof Date) out[f.name] = f.type === "date" ? toDateInput(v) : toLocalInput(v);
    else if (f.type === "password") continue;
    else out[f.name] = v;
  }
  return out;
}
