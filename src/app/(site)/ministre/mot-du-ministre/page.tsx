import { notFound } from "next/navigation";
import { getMenuSection, getMinister } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { SideNav } from "@/components/site/SideNav";
import { Prose } from "@/components/site/Prose";
import { DemoBanner } from "@/components/site/DemoBanner";
import { Reveal } from "@/components/motion/Reveal";
import { MinisterAside } from "../MinisterAside";

export const revalidate = 60;
export const metadata = { title: "Mot du ministre", description: "Message du ministre de l'Environnement, de la Pêche et du Développement Durable." };

export default async function Page() {
  const [minister, section] = await Promise.all([getMinister(), getMenuSection("/ministre")]);
  if (!minister) notFound();
  return (
    <>
      <PageHero title="Mot du ministre" lead={minister.message_title} image="/images/savane-crepuscule.webp" eyebrow="Le ministre" crumbs={[{ label: "Le ministre", href: "/ministre" }, { label: "Mot du ministre" }]} />
      <div className="container page-layout">
        <SideNav section={section} current="/ministre/mot-du-ministre">
          <MinisterAside minister={minister} />
        </SideNav>
        <Reveal>
          {minister.is_placeholder && (
            <DemoBanner>
              <strong>Texte provisoire de mise en page.</strong> Ce message ne constitue pas une déclaration du ministre. Il est destiné à être remplacé par le message officiel depuis l&apos;espace d&apos;administration (rubrique Ministre).
            </DemoBanner>
          )}
          <Prose source={minister.message_body} />
          <p style={{ marginTop: "2.5rem", fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "var(--forest)" }}>
            {minister.full_name}
            <br />
            <span className="muted" style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem" }}>{minister.title}</span>
          </p>
        </Reveal>
      </div>
    </>
  );
}
