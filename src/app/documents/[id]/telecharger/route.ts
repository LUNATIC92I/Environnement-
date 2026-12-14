import path from "node:path";
import { readFile } from "node:fs/promises";
import { query, queryOne } from "@/lib/db";
import { MIME, readMedia } from "@/lib/storage";
import { slugify } from "@/lib/format";

/**
 * Téléchargement d'un document publié. Incrémente le compteur et renvoie
 * le fichier en pièce jointe (ou en ligne avec ?apercu=1).
 */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const num = Number(id);
  if (!Number.isInteger(num) || num <= 0) return new Response("Document introuvable", { status: 404 });
  const doc = await queryOne<{ title: string; file_path: string }>("SELECT title, file_path FROM documents WHERE id = $1 AND published = TRUE", [num]);
  if (!doc) return new Response("Document introuvable", { status: 404 });

  let data: Buffer | null = null;
  if (doc.file_path.startsWith("/media/")) data = (await readMedia(doc.file_path))?.data ?? null;
  else if (doc.file_path.startsWith("/documents/")) {
    // Fichiers fournis avec le portail (public/documents).
    const base = path.resolve("public/documents");
    const abs = path.resolve("public", `.${doc.file_path}`);
    if (abs.startsWith(base + path.sep)) data = await readFile(abs).catch(() => null);
  }
  if (!data) return new Response("Fichier indisponible", { status: 404 });

  const preview = new URL(req.url).searchParams.get("apercu") === "1";
  if (!preview) await query("UPDATE documents SET downloads = downloads + 1 WHERE id = $1", [num]);
  const ext = doc.file_path.split(".").pop()?.toLowerCase() ?? "pdf";
  const filename = `${slugify(doc.title) || "document"}.${ext}`;
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": MIME[ext] ?? "application/octet-stream",
      "Content-Disposition": `${preview && ext === "pdf" ? "inline" : "attachment"}; filename="${filename}"`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
