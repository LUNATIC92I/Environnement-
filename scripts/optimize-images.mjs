/**
 * Convertit les photographies sources (assets-src/*.jpg) en WebP optimisé
 * dans public/images. À relancer après l'ajout de nouvelles photos sources.
 */
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";

const src = path.resolve("assets-src");
const out = path.resolve("public/images");
await mkdir(out, { recursive: true });
for (const file of await readdir(src)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const name = file.replace(/\.(jpe?g|png)$/i, "");
  await sharp(path.join(src, file))
    .resize({ width: 2000, withoutEnlargement: true })
    .webp({ quality: 74 })
    .toFile(path.join(out, `${name}.webp`));
  console.log("✓", name);
}
