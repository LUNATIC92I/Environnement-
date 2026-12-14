import { MIME, readMedia } from "@/lib/storage";

/** Diffusion des fichiers téléversés (images et documents). */
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  if (path.some((p) => p === ".." || p.includes("\\"))) return new Response("Requête invalide", { status: 400 });
  const file = await readMedia(`/media/${path.join("/")}`);
  if (!file) return new Response("Fichier introuvable", { status: 404 });
  const ext = path[path.length - 1].split(".").pop()?.toLowerCase() ?? "";
  return new Response(new Uint8Array(file.data), {
    headers: {
      "Content-Type": MIME[ext] ?? "application/octet-stream",
      "Content-Length": String(file.size),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
