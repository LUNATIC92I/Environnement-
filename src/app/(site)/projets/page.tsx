import Link from "next/link";
import { listProjects } from "@/lib/content";
import { PROJECT_THEMES } from "@/lib/taxonomy";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/Cards";
import { DemoBanner } from "@/components/site/DemoBanner";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export const revalidate = 60;
export const metadata = { title: "Projets et initiatives", description: "Projets du ministère : restauration des terres, reboisement, lac Tchad, pêche artisanale, aquaculture et adaptation climatique." };

type Props = { searchParams: Promise<{ theme?: string }> };

export default async function ProjectsPage({ searchParams }: Props) {
  const { theme } = await searchParams;
  const valid = theme && theme in PROJECT_THEMES ? theme : undefined;
  const [projects, all] = await Promise.all([listProjects(valid), listProjects()]);
  return (
    <>
      <PageHero
        title="Projets et initiatives"
        lead="Les programmes conduits ou accompagnés par le ministère pour restaurer les écosystèmes, valoriser les ressources halieutiques et renforcer la résilience des populations."
        image="/images/plantation.webp"
        crumbs={[{ label: "Projets et initiatives" }]}
      />
      <section className="section" style={{ paddingTop: "3rem" }}>
        <div className="container">
          {all.some((p) => p.is_demo) && (
            <DemoBanner>
              <strong>Fiches de démonstration.</strong> Les projets présentés ci-dessous illustrent la structure des fiches (objectifs, zone, partenaires, activités, résultats). Ils ne décrivent pas des réalisations officielles et doivent être remplacés par les projets validés par le ministère.
            </DemoBanner>
          )}
          <nav className="filters" aria-label="Filtrer par thématique">
            <Link href="/projets" className={`chip${!valid ? " is-active" : ""}`}>Toutes les thématiques</Link>
            {Object.entries(PROJECT_THEMES).map(([k, v]) =>
              all.some((p) => p.theme === k) ? (
                <Link key={k} href={`/projets?theme=${k}`} className={`chip${valid === k ? " is-active" : ""}`}>
                  {v}
                </Link>
              ) : null,
            )}
          </nav>
          <Stagger className="news-grid" key={valid ?? "all"}>
            {projects.map((p) => (
              <StaggerItem key={p.id}>
                <ProjectCard project={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
