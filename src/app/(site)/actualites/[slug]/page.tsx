import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNews, relatedNews } from "@/lib/content";
import { formatDate, readingTime } from "@/lib/format";
import { NEWS_CATEGORIES, label } from "@/lib/taxonomy";
import { plainText } from "@/lib/markdown";
import { Prose } from "@/components/site/Prose";
import { Share } from "@/components/site/Share";
import { NewsCard } from "@/components/site/Cards";
import { DemoBanner } from "@/components/site/DemoBanner";
import { ArrowLeft, Clock, Pin } from "@/components/site/Icons";
import { HeroText } from "@/components/motion/HeroText";
import { Reveal } from "@/components/motion/Reveal";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = await getNews(slug);
  if (!item) return { title: "Article introuvable" };
  return {
    title: item.title,
    description: plainText(item.excerpt, 160),
    alternates: { canonical: `/actualites/${item.slug}` },
    openGraph: { type: "article", title: item.title, description: plainText(item.excerpt, 160), publishedTime: new Date(item.published_at).toISOString(), images: item.image ? [item.image] : undefined },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const item = await getNews(slug);
  if (!item) notFound();
  const related = await relatedNews(item);
  const backHref = item.category === "discours" ? "/ministre/discours" : `/actualites?categorie=${item.category}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: item.title,
    datePublished: new Date(item.published_at).toISOString(),
    dateModified: new Date(item.updated_at).toISOString(),
    image: item.image ? [item.image] : undefined,
    publisher: { "@type": "GovernmentOrganization", name: "Ministère de l'Environnement, de la Pêche et du Développement Durable" },
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="container container--narrow article-head">
        <nav className="breadcrumbs" aria-label="Fil d'Ariane" style={{ color: "var(--muted)" }}>
          <ol>
            <li style={{ color: "var(--muted)" }}><Link href="/" style={{ color: "var(--green)" }}>Accueil</Link></li>
            <li style={{ color: "var(--muted)" }}><Link href="/actualites" style={{ color: "var(--green)" }}>Actualités</Link></li>
            <li style={{ color: "var(--muted)" }}><Link href={backHref} style={{ color: "var(--green)" }}>{label(NEWS_CATEGORIES, item.category)}</Link></li>
          </ol>
        </nav>
        <HeroText>
          <span className="meta__cat">{label(NEWS_CATEGORIES, item.category)}</span>
          <h1>{item.title}</h1>
          <p className="lead">{item.excerpt}</p>
          <div className="meta" style={{ marginTop: "1.5rem", justifyContent: "space-between", gap: "1rem" }}>
            <div className="meta">
              <time dateTime={new Date(item.published_at).toISOString()}>Publié le {formatDate(item.published_at)}</time>
              {item.location && (
                <span style={{ display: "inline-flex", gap: "0.3rem", alignItems: "center" }}>
                  <Pin size={14} /> {item.location}
                </span>
              )}
              <span style={{ display: "inline-flex", gap: "0.3rem", alignItems: "center" }}>
                <Clock size={14} /> {readingTime(item.body)} min de lecture
              </span>
            </div>
            <Share title={item.title} path={`/actualites/${item.slug}`} />
          </div>
        </HeroText>
      </header>

      {item.image && (
        <div className="container">
          <Reveal>
            <figure style={{ margin: 0 }}>
              <div className="article-cover">
                <Image src={item.image} alt="" fill priority sizes="(max-width: 1240px) 100vw, 1240px" />
              </div>
              <figcaption className="figcaption">{item.image_credit ?? "Photographie d'illustration."}</figcaption>
            </figure>
          </Reveal>
        </div>
      )}

      <div className="container container--narrow" style={{ paddingBlock: "3rem 5rem" }}>
        {item.is_demo && <DemoBanner />}
        <Prose source={item.body} className="article-body" />
        <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid var(--line)", display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
          <Link href={backHref} className="link-arrow">
            <ArrowLeft size={16} /> Retour aux publications
          </Link>
          <Share title={item.title} path={`/actualites/${item.slug}`} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="section section--mist" aria-labelledby="related-title">
          <div className="container">
            <h2 id="related-title" className="section-title" style={{ marginBottom: "2.5rem" }}>
              À lire également
            </h2>
            <div className="news-grid">
              {related.map((n) => (
                <NewsCard key={n.id} item={n} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
