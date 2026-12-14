import { getMenuSection, listNews } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { SideNav } from "@/components/site/SideNav";
import { NewsCard } from "@/components/site/Cards";
import { Reveal } from "@/components/motion/Reveal";

export const revalidate = 60;
export const metadata = { title: "Discours et interventions du ministre" };

export default async function Page() {
  const [{ rows }, section] = await Promise.all([listNews({ category: "discours", limit: 50 }), getMenuSection("/ministre")]);
  return (
    <>
      <PageHero title="Discours et interventions" lead="Textes officiels des allocutions, déclarations et interventions publiques du ministre, publiés par le service de la communication." eyebrow="Le ministre" image="/images/micro.webp" crumbs={[{ label: "Le ministre", href: "/ministre" }, { label: "Discours et interventions" }]} compact />
      <div className="container page-layout">
        <SideNav section={section} current="/ministre/discours" />
        <Reveal>
          {rows.length ? (
            <div className="news-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
              {rows.map((n) => (
                <NewsCard key={n.id} item={n} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h3>Aucune intervention publiée</h3>
              <p>Les discours officiels seront mis en ligne après validation par le cabinet du ministre.</p>
            </div>
          )}
        </Reveal>
      </div>
    </>
  );
}
