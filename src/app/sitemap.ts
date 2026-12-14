import type { MetadataRoute } from "next";
import { query } from "@/lib/db";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL ?? "http://localhost:3000";
  const [pages, news, projects] = await Promise.all([
    query<{ section: string; slug: string; updated_at: Date }>("SELECT section, slug, updated_at FROM pages WHERE published = TRUE"),
    query<{ slug: string; updated_at: Date }>("SELECT slug, updated_at FROM news WHERE status = 'publie' AND published_at <= NOW()"),
    query<{ slug: string; updated_at: Date }>("SELECT slug, updated_at FROM projects WHERE published = TRUE"),
  ]);
  const statics = ["", "/actualites", "/actualites/evenements", "/projets", "/galerie", "/mediatheque", "/documentation", "/contact", "/ministre/mot-du-ministre", "/ministre/biographie", "/ministre/agenda", "/ministre/discours", "/plan-du-site"];
  return [
    ...statics.map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...pages.map((p) => ({ url: `${base}/${p.section}${p.slug === "index" ? "" : `/${p.slug}`}`, lastModified: p.updated_at, priority: 0.6 })),
    ...news.map((n) => ({ url: `${base}/actualites/${n.slug}`, lastModified: n.updated_at, priority: 0.5 })),
    ...projects.map((p) => ({ url: `${base}/projets/${p.slug}`, lastModified: p.updated_at, priority: 0.5 })),
  ];
}
