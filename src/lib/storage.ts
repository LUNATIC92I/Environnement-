import "server-only";
import path from "node:path";
import { mkdir, readFile, stat, writeFile, unlink } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import sharp from "sharp";

/**
 * Stockage des médias téléversés. Les fichiers sont rangés par type et par
 * mois (images/2026/12/uuid.webp) et servis par la route /media/[...path].
 * Les images sont recompressées en WebP ; les PDF sont contrôlés par signature.
 */
export const STORAGE_DIR = path.resolve(process.env.STORAGE_DIR ?? "./storage/uploads");

const MAX_IMAGE = 15 * 1024 * 1024;
const MAX_DOC = 25 * 1024 * 1024;
const DOC_TYPES: Record<string, { ext: string; magic: number[] }> = {
  pdf: { ext: "pdf", magic: [0x25, 0x50, 0x44, 0x46] }, // %PDF
  docx: { ext: "docx", magic: [0x50, 0x4b, 0x03, 0x04] }, // ZIP (OOXML)
  xlsx: { ext: "xlsx", magic: [0x50, 0x4b, 0x03, 0x04] },
};

function monthDir(kind: "images" | "documents") {
  const d = new Date();
  return path.join(kind, String(d.getFullYear()), String(d.getMonth() + 1).padStart(2, "0"));
}

export async function saveImage(file: File) {
  if (file.size > MAX_IMAGE) throw new Error("Image trop volumineuse (15 Mo maximum).");
  const input = Buffer.from(await file.arrayBuffer());
  let out: Buffer;
  try {
    out = await sharp(input).rotate().resize({ width: 2200, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
  } catch {
    throw new Error("Le fichier transmis n'est pas une image valide.");
  }
  const rel = path.join(monthDir("images"), `${randomUUID()}.webp`);
  await mkdir(path.join(STORAGE_DIR, path.dirname(rel)), { recursive: true });
  await writeFile(path.join(STORAGE_DIR, rel), out);
  return `/media/${rel.split(path.sep).join("/")}`;
}

export async function saveDocument(file: File) {
  if (file.size > MAX_DOC) throw new Error("Document trop volumineux (25 Mo maximum).");
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const type = DOC_TYPES[ext];
  if (!type) throw new Error("Format non accepté (PDF, DOCX ou XLSX).");
  const buf = Buffer.from(await file.arrayBuffer());
  if (!type.magic.every((b, i) => buf[i] === b)) throw new Error("Le contenu du fichier ne correspond pas à son extension.");
  const rel = path.join(monthDir("documents"), `${randomUUID()}.${type.ext}`);
  await mkdir(path.join(STORAGE_DIR, path.dirname(rel)), { recursive: true });
  await writeFile(path.join(STORAGE_DIR, rel), buf);
  return { path: `/media/${rel.split(path.sep).join("/")}`, size: buf.length, format: type.ext.toUpperCase() };
}

/** Résout un chemin public /media/... en chemin disque, sans sortie du dossier de stockage. */
export function resolveMediaPath(publicPath: string) {
  if (!publicPath.startsWith("/media/")) return null;
  const abs = path.resolve(STORAGE_DIR, publicPath.slice("/media/".length));
  if (!abs.startsWith(STORAGE_DIR + path.sep)) return null;
  return abs;
}

export async function readMedia(publicPath: string) {
  const abs = resolveMediaPath(publicPath);
  if (!abs) return null;
  try {
    const s = await stat(abs);
    if (!s.isFile()) return null;
    return { data: await readFile(abs), size: s.size, mtime: s.mtime };
  } catch {
    return null;
  }
}

export async function deleteMedia(publicPath: string | null | undefined) {
  if (!publicPath) return;
  const abs = resolveMediaPath(publicPath);
  if (abs) await unlink(abs).catch(() => undefined);
}

export const MIME: Record<string, string> = {
  webp: "image/webp",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
};
