import Link from "next/link";
import { searchAll } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { plainText } from "@/lib/markdown";
import { PageHero } from "@/components/site/PageHero";
import { Search } from "@/components/site/Icons";

export const metadata = { title: "Recherche", robots: { index: false } };

type Props = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q: raw } = await searchParams;
  const q = raw?.trim().slice(0, 100) ?? "";
  const hits = q.length >= 2 ? await searchAll(q) : [];
  return (
    <>
      <PageHero title="Recherche" lead={q ? `${hits.length} résultat${hits.length > 1 ? "s" : ""} pour « ${q} »` : "Recherchez dans les pages, actualités, projets et documents du portail."} crumbs={[{ label: "Recherche" }]} compact />
      <section className="section" style={{ paddingTop: "3rem" }}>
        <div className="container container--narrow">
          <form className="search-panel search-panel--simple" action="/recherche" role="search">
            <div className="field">
              <label htmlFor="q">Termes recherchés</label>
              <input id="q" name="q" type="search" className="input" defaultValue={q} minLength={2} maxLength={100} />
            </div>
            <button className="btn" type="submit"><Search /> Rechercher</button>
          </form>
          {q.length >= 2 && hits.length === 0 && (
            <div className="empty">
              <h3>Aucun résultat</h3>
              <p>Vérifiez l&apos;orthographe ou essayez des termes plus généraux.</p>
            </div>
          )}
          <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {hits.map((h, i) => (
              <li key={i} style={{ padding: "1.5rem 0", borderBottom: "1px solid var(--line)" }}>
                <div className="meta">
                  <span className="meta__cat">{h.type}</span>
                  {h.date && <span>{formatDate(h.date)}</span>}
                </div>
                <h2 style={{ fontSize: "1.3rem", margin: "0.4rem 0" }}>
                  <Link href={h.href} style={{ textDecoration: "none" }}>{h.title}</Link>
                </h2>
                <p className="muted" style={{ margin: 0 }}>{plainText(h.excerpt, 220)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
