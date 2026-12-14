import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, listProjects } from "@/lib/content";
import { PROJECT_STATUS, PROJECT_THEMES, label } from "@/lib/taxonomy";
import { plainText } from "@/lib/markdown";
import { PageHero } from "@/components/site/PageHero";
import { Prose } from "@/components/site/Prose";
import { DemoBanner } from "@/components/site/DemoBanner";
import { ProjectCard } from "@/components/site/Cards";
import { ArrowLeft } from "@/components/site/Icons";
import { Reveal } from "@/components/motion/Reveal";

export const revalidate = 60;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return { title: "Projet introuvable" };
  return { title: p.title, description: plainText(p.summary, 160), alternates: { canonical: `/projets/${p.slug}` } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) notFound();
  const others = (await listProjects()).filter((x) => x.id !== p.id).slice(0, 3);
  const blocks = [
    ["Contexte", p.context],
    ["Objectifs", p.objectives],
    ["Activités", p.activities],
    ["Résultats attendus", p.results],
    ["Partenaires", p.partners],
  ].filter(([, v]) => v && v.trim());

  return (
    <>
      <PageHero title={p.title} lead={p.summary} image={p.image} eyebrow={label(PROJECT_THEMES, p.theme)} crumbs={[{ label: "Projets et initiatives", href: "/projets" }, { label: p.title }]} />
      <div className="container page-layout page-layout--wide">
        <Reveal>
          {p.is_demo && (
            <DemoBanner>
              <strong>Fiche de démonstration.</strong> Cette fiche présente un exemple de structure. Les informations doivent être remplacées par les données officielles du projet (intitulé, financement, partenaires, résultats mesurés).
            </DemoBanner>
          )}
          <div className="project-blocks">
            {blocks.map(([title, body]) => (
              <section key={title} className="project-block">
                <h2>{title}</h2>
                <Prose source={body} />
              </section>
            ))}
          </div>
          <div style={{ marginTop: "3rem" }}>
            <Link href="/projets" className="link-arrow">
              <ArrowLeft size={16} /> Tous les projets
            </Link>
          </div>
        </Reveal>
        <aside className="side-nav">
          <dl className="fact-sheet">
            <div>
              <dt>Statut</dt>
              <dd>{label(PROJECT_STATUS, p.status)}</dd>
            </div>
            <div>
              <dt>Thématique</dt>
              <dd>{label(PROJECT_THEMES, p.theme)}</dd>
            </div>
            <div>
              <dt>Zone d&apos;intervention</dt>
              <dd style={{ whiteSpace: "pre-line" }}>{p.zone}</dd>
            </div>
            {p.period && (
              <div>
                <dt>Période</dt>
                <dd>{p.period}</dd>
              </div>
            )}
          </dl>
          <div className="side-box">
            <h3>Informations complémentaires</h3>
            <p>Pour toute demande relative à ce projet, adressez-vous à la direction technique compétente.</p>
            <Link href="/contact#formulaire" className="link-arrow">Contacter le ministère</Link>
          </div>
        </aside>
      </div>
      {others.length > 0 && (
        <section className="section section--mist">
          <div className="container">
            <h2 className="section-title" style={{ marginBottom: "2.5rem" }}>Autres projets</h2>
            <div className="news-grid">
              {others.map((o) => (
                <ProjectCard key={o.id} project={o} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
