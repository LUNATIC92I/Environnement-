import { listMedia } from "@/lib/content";
import { MEDIA_CATEGORIES, label } from "@/lib/taxonomy";
import { PageHero } from "@/components/site/PageHero";
import { Gallery } from "@/components/site/Gallery";
import { DemoBanner } from "@/components/site/DemoBanner";

export const revalidate = 60;
export const metadata = { title: "Galerie photographique", description: "Missions de terrain, reboisement, pêche, protection de la faune et événements institutionnels en images." };

export default async function GalleryPage() {
  const photos = await listMedia("photo");
  return (
    <>
      <PageHero title="Galerie photographique" lead="Missions de terrain, activités du ministre, campagnes de sensibilisation, reboisement, pêche, faune et événements institutionnels." image="/images/girafe.webp" crumbs={[{ label: "Actualités", href: "/actualites" }, { label: "Galerie photographique" }]} compact />
      <section className="section" style={{ paddingTop: "3rem" }}>
        <div className="container">
          {photos.some((p) => p.is_demo) && (
            <DemoBanner>
              <strong>Photographies d&apos;illustration.</strong> Ces images proviennent de banques d&apos;images libres de droits et servent à la mise en page. Elles seront remplacées par les photographies officielles du ministère.
            </DemoBanner>
          )}
          <Gallery
            categories={MEDIA_CATEGORIES}
            photos={photos.map((p) => ({ id: p.id, title: p.title, caption: p.caption, category: p.category, categoryLabel: label(MEDIA_CATEGORIES, p.category), src: p.src!, credit: p.credit }))}
          />
        </div>
      </section>
    </>
  );
}
