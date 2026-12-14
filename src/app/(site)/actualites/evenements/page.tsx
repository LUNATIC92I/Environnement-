import { getMenuSection, listEvents, listNews } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { SideNav } from "@/components/site/SideNav";
import { AgendaList } from "@/components/site/AgendaList";
import { NewsCard } from "@/components/site/Cards";
import { Reveal } from "@/components/motion/Reveal";

export const revalidate = 60;
export const metadata = { title: "Événements", description: "Événements nationaux et internationaux liés à l'environnement, à la pêche et au développement durable." };

export default async function EventsPage() {
  const [events, { rows }, section] = await Promise.all([listEvents("evenement"), listNews({ category: "evenement", limit: 6 }), getMenuSection("/actualites")]);
  const now = Date.now() - 86400000;
  const upcoming = events.filter((e) => new Date(e.ends_at ?? e.starts_at).getTime() >= now).reverse();
  const past = events.filter((e) => new Date(e.ends_at ?? e.starts_at).getTime() < now);
  return (
    <>
      <PageHero
        title="Événements"
        lead="Journées nationales et internationales, conférences, campagnes et rencontres auxquelles le ministère participe ou qu'il organise."
        image="/images/seminaire.webp"
        crumbs={[{ label: "Actualités", href: "/actualites" }, { label: "Événements" }]}
        compact
      />
      <div className="container page-layout">
        <SideNav section={section} current="/actualites/evenements" />
        <Reveal>
          <h2>Calendrier</h2>
          <AgendaList events={upcoming} empty="Aucun événement à venir n'est annoncé pour le moment." />
          {past.length > 0 && (
            <>
              <h2 style={{ marginTop: "3rem" }}>Événements passés</h2>
              <AgendaList events={past} />
            </>
          )}
          {rows.length > 0 && (
            <>
              <h2 style={{ marginTop: "3.5rem" }}>Comptes rendus</h2>
              <div className="news-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
                {rows.map((n) => (
                  <NewsCard key={n.id} item={n} />
                ))}
              </div>
            </>
          )}
        </Reveal>
      </div>
    </>
  );
}
