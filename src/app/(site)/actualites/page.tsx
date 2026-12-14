import Link from "next/link";
import { listNews, newsCategoryCounts } from "@/lib/content";
import { NEWS_CATEGORIES } from "@/lib/taxonomy";
import { PageHero } from "@/components/site/PageHero";
import { NewsCard } from "@/components/site/Cards";
import { Search } from "@/components/site/Icons";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export const revalidate = 60;
const PER_PAGE = 9;

type Props = { searchParams: Promise<{ categorie?: string; q?: string; page?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const { categorie } = await searchParams;
  const cat = categorie && categorie in NEWS_CATEGORIES ? NEWS_CATEGORIES[categorie as keyof typeof NEWS_CATEGORIES] : null;
  return { title: cat ? `${cat}s` : "Actualités", description: "Actualités, communiqués officiels, visites et missions de terrain du ministère." };
}

export default async function NewsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const category = sp.categorie && sp.categorie in NEWS_CATEGORIES ? sp.categorie : undefined;
  const q = sp.q?.trim().slice(0, 100) || undefined;
  const page = Math.max(1, Number(sp.page) || 1);
  const [{ rows, total }, counts] = await Promise.all([
    listNews({ category, q, limit: PER_PAGE, offset: (page - 1) * PER_PAGE }),
    newsCategoryCounts(),
  ]);
  const pages = Math.ceil(total / PER_PAGE);
  const qs = (p: Record<string, string | number | undefined>) => {
    const params = new URLSearchParams();
    Object.entries({ categorie: category, q, ...p }).forEach(([k, v]) => v !== undefined && v !== "" && params.set(k, String(v)));
    const s = params.toString();
    return s ? `/actualites?${s}` : "/actualites";
  };
  const isCommunique = category === "communique";

  return (
    <>
      <PageHero
        title={isCommunique ? "Communiqués officiels" : "Actualités"}
        lead={
          isCommunique
            ? "Les communiqués de presse et annonces officielles publiés par le ministère."
            : "Visites officielles, rencontres institutionnelles, missions de terrain, projets environnementaux et événements : suivez l'action du ministère."
        }
        image="/images/conference.webp"
        crumbs={isCommunique ? [{ label: "Actualités", href: "/actualites" }, { label: "Communiqués officiels" }] : [{ label: "Actualités" }]}
        compact
      />
      <section className="section" style={{ paddingTop: "3rem" }}>
        <div className="container">
          <form className="search-panel search-panel--simple" action="/actualites" role="search">
            {category && <input type="hidden" name="categorie" value={category} />}
            <div className="field">
              <label htmlFor="news-q">Rechercher une actualité</label>
              <input id="news-q" className="input" type="search" name="q" defaultValue={q} placeholder="Mot-clé, lieu, thème…" maxLength={100} />
            </div>
            <button className="btn" type="submit">
              <Search /> Rechercher
            </button>
          </form>

          <nav className="filters" aria-label="Filtrer par catégorie">
            <Link href={q ? `/actualites?q=${encodeURIComponent(q)}` : "/actualites"} className={`chip${!category ? " is-active" : ""}`} aria-current={!category ? "page" : undefined}>
              Toutes
            </Link>
            {Object.entries(NEWS_CATEGORIES).map(([key, lbl]) =>
              counts[key] ? (
                <Link key={key} href={`/actualites?categorie=${key}${q ? `&q=${encodeURIComponent(q)}` : ""}`} className={`chip${category === key ? " is-active" : ""}`} aria-current={category === key ? "page" : undefined}>
                  {lbl} <span className="chip__count">{counts[key]}</span>
                </Link>
              ) : null,
            )}
          </nav>

          <p className="muted" aria-live="polite" style={{ marginBottom: "2rem" }}>
            {total} publication{total > 1 ? "s" : ""}
            {q ? ` pour « ${q} »` : ""}
          </p>

          {rows.length ? (
            <Stagger className="news-grid" key={`${category}-${q}-${page}`}>
              {rows.map((n) => (
                <StaggerItem key={n.id}>
                  <NewsCard item={n} />
                </StaggerItem>
              ))}
            </Stagger>
          ) : (
            <div className="empty">
              <h3>Aucun résultat</h3>
              <p>Aucune publication ne correspond à votre recherche. Essayez un autre mot-clé ou une autre catégorie.</p>
              <Link href="/actualites" className="btn btn--outline">Réinitialiser les filtres</Link>
            </div>
          )}

          {pages > 1 && (
            <nav className="pagination" aria-label="Pagination">
              {page > 1 && <Link href={qs({ page: page - 1 })}>Précédent</Link>}
              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                <Link key={p} href={qs({ page: p })} aria-current={p === page ? "page" : undefined}>
                  {p}
                </Link>
              ))}
              {page < pages && <Link href={qs({ page: page + 1 })}>Suivant</Link>}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
