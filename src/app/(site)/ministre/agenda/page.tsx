import { getMenuSection, listEvents } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { SideNav } from "@/components/site/SideNav";
import { AgendaList } from "@/components/site/AgendaList";
import { Reveal } from "@/components/motion/Reveal";

export const revalidate = 60;
export const metadata = { title: "Agenda officiel du ministre" };

export default async function Page() {
  const [events, section] = await Promise.all([listEvents("agenda"), getMenuSection("/ministre")]);
  const now = Date.now();
  const upcoming = events.filter((e) => new Date(e.ends_at ?? e.starts_at).getTime() >= now - 86400000).reverse();
  const past = events.filter((e) => new Date(e.ends_at ?? e.starts_at).getTime() < now - 86400000);
  return (
    <>
      <PageHero title="Agenda officiel" lead="Les rendez-vous publics du ministre : audiences, réunions institutionnelles, missions de terrain et rencontres internationales." eyebrow="Le ministre" image="/images/reunion.webp" crumbs={[{ label: "Le ministre", href: "/ministre" }, { label: "Agenda officiel" }]} compact />
      <div className="container page-layout">
        <SideNav section={section} current="/ministre/agenda" />
        <Reveal>
          <h2>À venir</h2>
          <AgendaList events={upcoming} empty="Aucun rendez-vous public n'est programmé pour le moment." />
          {past.length > 0 && (
            <>
              <h2 style={{ marginTop: "3.5rem" }}>Rendez-vous passés</h2>
              <AgendaList events={past} />
            </>
          )}
        </Reveal>
      </div>
    </>
  );
}
