import { query } from "@/lib/db";

/** Rubriques de premier niveau proposées comme parent d'une entrée de menu. */
export async function menuParents(excludeId?: number) {
  return query<{ id: number; label: string }>("SELECT id, label FROM menu_items WHERE parent_id IS NULL AND id <> $1 ORDER BY position", [excludeId ?? 0]);
}
