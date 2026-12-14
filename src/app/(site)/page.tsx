import Image from "next/image";
import Link from "next/link";
import { Hero, type HeroSlide } from "@/components/site/Hero";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { Counter } from "@/components/motion/Counter";
import { Contours } from "@/components/site/Contours";
import { Carousel } from "@/components/site/Carousel";
import { Gallery } from "@/components/site/Gallery";
import { NewsMeta, NewsRow, ProjectCard } from "@/components/site/Cards";
import { DemoTag } from "@/components/site/DemoBanner";
import { ArrowRight, Download } from "@/components/site/Icons";
import { getDomains, getMinister, getSettings, latestDocuments, latestNews, listEvents, listMedia, listProjects, listStats } from "@/lib/content";
import { dateParts, formatDate, formatSize } from "@/lib/format";
import { DOCUMENT_CATEGORIES, MEDIA_CATEGORIES, label } from "@/lib/taxonomy";

export const revalidate = 60;

const SLIDES: HeroSlide[] = [
  { src: "/images/savane-acacia.webp", title: "Savanes et steppes sahéliennes", caption: "Photographie d'illustration, à remplacer par une vue des paysages du Tchad." },
  { src: "/images/plan-eau.webp", title: "Les eaux du bassin conventionnel du lac Tchad", caption: "Photographie d'illustration, à remplacer par une vue du lac Tchad." },
  { src: "/images/elephants.webp", title: "Une faune emblématique à protéger", caption: "Photographie d'illustration, à remplacer par une vue des aires protégées nationales." },
];

export default async function HomePage() {
  const [settings, minister, domains, stats, news, projects, photos, docs, agenda] = await Promise.all([
    getSettings(),
    getMinister(),
    getDomains(),
    listStats(),
    latestNews(5),
    listProjects(),
    listMedia("photo"),
    latestDocuments(4),
    listEvents("agenda", true),
  ]);
  const [lead, ...others] = news;
  const hasDemoStats = stats.some((s) => !s.is_official);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GovernmentOrganization",
    name: settings.site_name,
    url: process.env.SITE_URL ?? "http://localhost:3000",
    address: { "@type": "PostalAddress", addressLocality: "N'Djamena", addressCountry: "TD", streetAddress: settings.address },
    email: settings.email,
    telephone: settings.phone,
    parentOrganization: { "@type": "GovernmentOrganization", name: "Gouvernement de la République du Tchad" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero title={settings.hero_title} text={settings.hero_text} slides={SLIDES} />

      {/* Présentation du ministère */}
      <section className="section" aria-labelledby="intro-title">
        <div className="container intro">
          <Reveal className="intro__visual">
            <div className="intro__img intro__img--main">
              <Image src="/images/grand-arbre.webp" alt="Arbre isolé dans une plaine herbeuse" fill sizes="(max-width: 980px) 90vw, 45vw" />
            </div>
            <div className="intro__img intro__img--second">
              <Image src="/images/pepiniere.webp" alt="Jeunes plants en pépinière" fill sizes="25vw" />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <span className="eyebrow">Le ministère</span>
              <h2 id="intro-title" className="section-title">Une administration au service du patrimoine naturel tchadien</h2>
              <p className="lead">{settings.about_text}</p>
            </Reveal>
            <Stagger className="intro__pillars">
              {[
                ["01", "Environnement", "Forêts, faune, aires protégées, climat et lutte contre la désertification."],
                ["02", "Pêche et aquaculture", "Gestion durable des pêcheries continentales et essor de la pisciculture."],
                ["03", "Développement durable", "Planification, économie verte et éducation environnementale."],
              ].map(([n, t, d]) => (
                <StaggerItem key={n} className="pillar">
                  <span className="pillar__num">{n}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal delay={0.1}>
              <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", alignItems: "center" }}>
                <Link href="/ministere/missions-et-attributions" className="btn">
                  Missions et attributions <ArrowRight className="btn__arrow" />
                </Link>
                <Link href="/ministere/organisation-administrative" className="link-arrow">
                  Organisation administrative <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mot du ministre */}
      {minister && (
        <section className="section section--sand" aria-labelledby="minister-title">
          <div className="container minister">
            <Reveal className="minister__portrait">
              <div className="minister__frame">
                {minister.photo ? (
                  <Image src={minister.photo} alt={`Portrait officiel : ${minister.full_name}`} fill sizes="(max-width: 980px) 90vw, 35vw" />
                ) : (
                  <div className="minister__placeholder">
                    <p className="minister__placeholder-note">Emplacement de la photographie officielle, modifiable depuis l&apos;administration.</p>
                    <svg viewBox="0 0 200 220" aria-hidden="true">
                      <circle cx="100" cy="70" r="42" fill="currentColor" />
                      <path d="M20 220c4-62 38-96 80-96s76 34 80 96Z" fill="currentColor" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="minister__id">
                <p className="minister__name">{minister.full_name}</p>
                <p className="minister__role">{minister.title}</p>
              </div>
            </Reveal>
            <div>
              <Reveal>
                <span className="eyebrow">Mot du ministre</span>
                {minister.is_placeholder && (
                  <p style={{ marginBottom: "1rem" }}>
                    <DemoTag label="Texte provisoire, à remplacer par le message officiel" />
                  </p>
                )}
                <h2 id="minister-title" className="minister__quote">
                  {minister.message_title}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="minister__body">
                  {minister.message_excerpt.split(/\n\s*\n/).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", alignItems: "center" }}>
                  <Link href="/ministre/mot-du-ministre" className="btn">
                    Lire l&apos;intégralité du message <ArrowRight className="btn__arrow" />
                  </Link>
                  <Link href="/ministre/biographie" className="link-arrow">
                    Biographie <ArrowRight size={16} />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Domaines d'intervention */}
      <section className="section" aria-labelledby="domains-title">
        <div className="container">
          <Reveal className="section__head">
            <div className="section__head-text">
              <span className="eyebrow">Nos domaines d&apos;intervention</span>
              <h2 id="domains-title" className="section-title">Huit champs d&apos;action pour une gestion responsable du territoire</h2>
            </div>
            <p className="lead">Des écosystèmes sahariens aux plaines inondables du Logone, le ministère agit sur l&apos;ensemble des ressources naturelles du pays.</p>
          </Reveal>
          <Stagger className="domains" gap={0.07}>
            {domains.map((d, i) => (
              <StaggerItem key={d.id} className="domain-wrap">
                <Link href={d.href} className="domain" style={{ height: "100%" }}>
                  <div className="domain__img">
                    <Image src={d.image} alt="" fill sizes="(max-width: 680px) 100vw, (max-width: 980px) 50vw, 40vw" />
                  </div>
                  <div className="domain__content">
                    <span className="domain__index">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                    <span className="domain__more">
                      Découvrir <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Bandeau lac Tchad */}
      <section className="feature-band" aria-labelledby="lake-title">
        <Parallax className="feature-band__media" strength={14}>
          <Image src="/images/foret-eau.webp" alt="" fill sizes="100vw" />
        </Parallax>
        <div className="container">
          <Reveal className="feature-band__content">
            <span className="eyebrow eyebrow--light">Dossier prioritaire</span>
            <h2 id="lake-title" className="section-title">Le lac Tchad, patrimoine commun et ressource vitale</h2>
            <p className="lead" style={{ color: "rgba(255,255,255,0.88)" }}>
              Partagé avec le Cameroun, le Niger et le Nigeria, le lac Tchad fait vivre des millions de personnes par la pêche, l&apos;agriculture de décrue et l&apos;élevage. Sa préservation engage la coopération régionale autant que l&apos;action nationale.
            </p>
            <dl className="feature-band__facts">
              <div>
                <dt>Coopération</dt>
                <dd>Action concertée au sein de la Commission du bassin du lac Tchad.</dd>
              </div>
              <div>
                <dt>Écosystèmes</dt>
                <dd>Îles, eaux libres et marécages abritant une biodiversité singulière.</dd>
              </div>
              <div>
                <dt>Moyens d&apos;existence</dt>
                <dd>Pêche, agriculture de décrue et élevage pour les communautés riveraines.</dd>
              </div>
            </dl>
            <Link href="/environnement/protection-du-lac-tchad" className="btn btn--light">
              Découvrir le dossier <ArrowRight className="btn__arrow" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Actualités */}
      <section className="section" aria-labelledby="news-title">
        <div className="container">
          <Reveal className="section__head">
            <div className="section__head-text">
              <span className="eyebrow">Actualités et communiqués</span>
              <h2 id="news-title" className="section-title">L&apos;action du ministère au quotidien</h2>
            </div>
            <Link href="/actualites" className="btn btn--outline">
              Toutes les actualités <ArrowRight className="btn__arrow" />
            </Link>
          </Reveal>
          {lead ? (
            <div className="news-layout">
              <Reveal>
                <Link href={`/actualites/${lead.slug}`} className="news-lead">
                  <div className="news-lead__img">
                    <Image src={lead.image || "/images/savane-acacia.webp"} alt="" fill sizes="(max-width: 980px) 100vw, 58vw" />
                  </div>
                  <NewsMeta item={lead} />
                  <h3 style={{ marginTop: "0.75rem" }}>{lead.title}</h3>
                  <p className="muted">{lead.excerpt}</p>
                  <span className="link-arrow">
                    Lire l&apos;article <ArrowRight size={16} />
                  </span>
                </Link>
              </Reveal>
              <Stagger className="news-list">
                {others.map((n) => (
                  <StaggerItem key={n.id}>
                    <NewsRow item={n} />
                  </StaggerItem>
                ))}
                <StaggerItem>
                  <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", paddingTop: "1.25rem" }}>
                    <Link href="/actualites?categorie=communique" className="link-arrow">Communiqués officiels <ArrowRight size={16} /></Link>
                    <Link href="/actualites/evenements" className="link-arrow">Événements <ArrowRight size={16} /></Link>
                  </div>
                </StaggerItem>
              </Stagger>
            </div>
          ) : (
            <div className="empty">
              <h3>Aucune actualité publiée</h3>
              <p>Les publications du ministère apparaîtront ici.</p>
            </div>
          )}
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="section section--deep stats-section" aria-labelledby="stats-title">
        <Contours />
        <div className="container" style={{ position: "relative" }}>
          <Reveal className="section__head">
            <div className="section__head-text">
              <span className="eyebrow eyebrow--light">Chiffres clés</span>
              <h2 id="stats-title" className="section-title">Mesurer l&apos;action publique en faveur de l&apos;environnement</h2>
            </div>
            {hasDemoStats && <DemoTag label="Valeurs de démonstration" />}
          </Reveal>
          <Stagger className="stats">
            {stats.map((s) => (
              <StaggerItem key={s.id} className="stat">
                <div className="stat__value">
                  {s.value !== null ? (
                    <>
                      <Counter value={Number(s.value)} decimals={Number(s.value) % 1 ? 1 : 0} />
                      {s.unit && <span className="stat__unit">{s.unit}</span>}
                    </>
                  ) : (
                    <span className="stat__pending">Donnée à publier</span>
                  )}
                </div>
                <p className="stat__label">{s.label}</p>
                {s.description && <p className="stat__desc">{s.description}</p>}
                <span className="stat__source">{s.is_official ? `Source : ${s.source ?? "ministère"}${s.year ? `, ${s.year}` : ""}` : "Valeur indicative non officielle"}</span>
              </StaggerItem>
            ))}
          </Stagger>
          {hasDemoStats && (
            <p className="stats-note">
              Les valeurs affichées servent uniquement à illustrer le fonctionnement des compteurs. Elles ne constituent pas des statistiques officielles et seront remplacées par les données validées par les services techniques du ministère.
            </p>
          )}
        </div>
      </section>

      {/* Projets */}
      <section className="section section--forest" aria-labelledby="projects-title">
        <div className="container">
          <Carousel
            label="Projets et initiatives du ministère"
            head={
              <Reveal className="section__head-text">
                <span className="eyebrow eyebrow--light">Projets et initiatives</span>
                <h2 id="projects-title" className="section-title">Des programmes au plus près des territoires</h2>
                <p className="lead" style={{ color: "rgba(255,255,255,0.82)" }}>
                  Restauration des terres, reboisement, pêche artisanale, aquaculture : chaque fiche présente objectifs, zones d&apos;intervention, partenaires et résultats attendus.
                </p>
              </Reveal>
            }
          >
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </Carousel>
          <div style={{ marginTop: "2rem" }}>
            <Link href="/projets" className="link-arrow link-arrow--light">
              Tous les projets et initiatives <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Agenda et documentation */}
      <section className="section" aria-label="Agenda et documentation">
        <div className="container news-layout" style={{ gridTemplateColumns: "1fr 1.2fr" }}>
          <Reveal>
            <span className="eyebrow">Agenda officiel</span>
            <h2 className="section-title" style={{ fontSize: "clamp(1.6rem,2.6vw,2.2rem)" }}>Prochains rendez-vous</h2>
            <div className="agenda">
              {agenda.slice(0, 3).map((e) => {
                const d = dateParts(e.starts_at);
                return (
                  <div key={e.id} className="agenda-item">
                    <div className="agenda-date">
                      <span className="agenda-date__day">{d.day}</span>
                      <span className="agenda-date__month">{d.month}</span>
                      <span className="agenda-date__year">{d.year}</span>
                    </div>
                    <div>
                      <h3>{e.title}</h3>
                      <div className="meta">
                        {e.location && <span>{e.location}</span>}
                        {e.is_demo && <DemoTag />}
                      </div>
                    </div>
                  </div>
                );
              })}
              {agenda.length === 0 && <p className="muted">Aucun rendez-vous programmé pour le moment.</p>}
            </div>
            <div style={{ marginTop: "1.5rem" }}>
              <Link href="/ministre/agenda" className="link-arrow">Consulter l&apos;agenda <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Documentation</span>
            <h2 className="section-title" style={{ fontSize: "clamp(1.6rem,2.6vw,2.2rem)" }}>Textes, rapports et publications</h2>
            <div className="doc-list">
              {docs.map((doc) => (
                <div key={doc.id} className="doc">
                  <span className="doc__icon">{doc.file_format}</span>
                  <div>
                    <p className="doc__title">{doc.title}</p>
                    <div className="meta">
                      <span className="meta__cat">{label(DOCUMENT_CATEGORIES, doc.category)}</span>
                      <span>{formatDate(doc.published_on)}</span>
                      <span>{formatSize(doc.file_size)}</span>
                    </div>
                  </div>
                  <div className="doc__actions">
                    <a className="icon-btn" href={`/documents/${doc.id}/telecharger`} aria-label={`Télécharger : ${doc.title}`}>
                      <Download />
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "1.5rem" }}>
              <Link href="/documentation" className="link-arrow">Accéder à l&apos;espace documentaire <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Galerie */}
      <section className="section section--mist" aria-labelledby="gallery-title">
        <div className="container">
          <Reveal className="section__head">
            <div className="section__head-text">
              <span className="eyebrow">Galerie multimédia</span>
              <h2 id="gallery-title" className="section-title">Regards sur le terrain</h2>
            </div>
            <Link href="/galerie" className="btn btn--outline">
              Voir la galerie <ArrowRight className="btn__arrow" />
            </Link>
          </Reveal>
          <Reveal>
            <Gallery
              variant="strip"
              photos={photos.slice(0, 8).map((p) => ({
                id: p.id,
                title: p.title,
                caption: p.caption,
                category: p.category,
                categoryLabel: label(MEDIA_CATEGORIES, p.category),
                src: p.src!,
                credit: p.credit,
              }))}
            />
          </Reveal>
        </div>
      </section>

      {/* Services aux citoyens */}
      <section className="section section--deep stats-section" aria-labelledby="services-title">
        <Contours cx={200} cy={500} count={12} />
        <div className="container cta-band" style={{ position: "relative" }}>
          <Reveal>
            <span className="eyebrow eyebrow--light">Services aux citoyens</span>
            <h2 id="services-title" className="section-title">Un interlocuteur pour vos démarches environnementales</h2>
            <p className="lead" style={{ color: "rgba(255,255,255,0.82)" }}>
              Autorisations de pêche, évaluations environnementales, signalements d&apos;atteintes à l&apos;environnement : les services du ministère vous orientent et vous accompagnent.
            </p>
          </Reveal>
          <Stagger className="cta-links">
            {[
              ["/peche-aquaculture/reglementation-et-autorisations", "Réglementation et autorisations", "Permis de pêche, agréments, procédures"],
              ["/environnement/evaluation-environnementale", "Évaluation environnementale", "Études et notices d'impact"],
              ["/contact#formulaire", "Écrire au ministère", "Formulaire de contact sécurisé"],
              ["/documentation", "Documents téléchargeables", "Formulaires, textes et rapports"],
            ].map(([href, t, s]) => (
              <StaggerItem key={href}>
                <Link href={href} className="cta-link">
                  <div>
                    {t}
                    <span>{s}</span>
                  </div>
                  <ArrowRight />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
