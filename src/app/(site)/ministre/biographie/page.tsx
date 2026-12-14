import { notFound } from "next/navigation";
import { getMenuSection, getMinister } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { SideNav } from "@/components/site/SideNav";
import { Prose } from "@/components/site/Prose";
import { DemoBanner } from "@/components/site/DemoBanner";
import { Reveal } from "@/components/motion/Reveal";
import { MinisterAside } from "../MinisterAside";

export const revalidate = 60;
export const metadata = { title: "Biographie du ministre" };

export default async function Page() {
  const [minister, section] = await Promise.all([getMinister(), getMenuSection("/ministre")]);
  if (!minister) notFound();
  return (
    <>
      <PageHero title="Biographie" lead={`${minister.full_name}, ${minister.title}`} eyebrow="Le ministre" crumbs={[{ label: "Le ministre", href: "/ministre" }, { label: "Biographie" }]} compact />
      <div className="container page-layout">
        <SideNav section={section} current="/ministre/biographie">
          <MinisterAside minister={minister} />
        </SideNav>
        <Reveal>
          {minister.is_placeholder && (
            <DemoBanner>
              <strong>Biographie à renseigner.</strong> Les informations ci-dessous constituent une structure de présentation. Aucune donnée biographique n&apos;a été inventée : le parcours officiel du ministre doit être saisi depuis l&apos;administration.
            </DemoBanner>
          )}
          <Prose source={minister.biography} />
        </Reveal>
      </div>
    </>
  );
}
