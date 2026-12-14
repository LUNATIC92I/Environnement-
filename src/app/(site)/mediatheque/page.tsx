import Image from "next/image";
import Link from "next/link";
import { listMedia } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { DemoTag } from "@/components/site/DemoBanner";
import { ArrowRight, Play } from "@/components/site/Icons";
import { Reveal } from "@/components/motion/Reveal";

export const revalidate = 60;
export const metadata = { title: "Médiathèque", description: "Vidéos, reportages et ressources multimédias du ministère." };

/** N'accepte que les URL d'intégration YouTube (domaine sans cookies). */
function embedUrl(url: string | null) {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null;
}

export default async function MediaPage() {
  const [videos, photos] = await Promise.all([listMedia("video"), listMedia("photo")]);
  return (
    <>
      <PageHero title="Médiathèque" lead="Reportages vidéo, interventions filmées et ressources multimédias mises à disposition du public et de la presse." image="/images/micro.webp" crumbs={[{ label: "Actualités", href: "/actualites" }, { label: "Médiathèque" }]} compact />
      <section className="section" style={{ paddingTop: "3.5rem" }}>
        <div className="container">
          <h2 className="section-title">Vidéos</h2>
          <div className="video-grid" style={{ marginTop: "2rem" }}>
            {videos.map((v) => {
              const src = embedUrl(v.video_url);
              return (
                <Reveal key={v.id} className="video-card">
                  <div className="video-card__frame">
                    {src ? (
                      <iframe src={src} title={v.title} loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen />
                    ) : (
                      <>
                        {v.src && <Image src={v.src} alt="" fill sizes="50vw" />}
                        <div className="video-card__placeholder">
                          <div>
                            <Play size={40} />
                            <p style={{ marginTop: "0.75rem" }}>Emplacement vidéo : ajoutez le lien YouTube officiel depuis l&apos;administration.</p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  <h3>{v.title}</h3>
                  <div className="meta">
                    {v.caption && <span>{v.caption}</span>}
                    {v.is_demo && <DemoTag />}
                  </div>
                </Reveal>
              );
            })}
          </div>
          {videos.length === 0 && <p className="muted">Aucune vidéo publiée pour le moment.</p>}
        </div>
      </section>
      <section className="section section--mist">
        <div className="container cta-band">
          <div>
            <span className="eyebrow">Photothèque</span>
            <h2 className="section-title">{photos.length} photographies disponibles</h2>
            <p className="lead">Consultez la galerie photographique, organisée par thèmes, avec visionneuse plein écran.</p>
            <Link href="/galerie" className="btn">
              Ouvrir la galerie <ArrowRight className="btn__arrow" />
            </Link>
          </div>
          <div>
            <span className="eyebrow">Espace presse</span>
            <h2 className="section-title" style={{ fontSize: "1.6rem" }}>Ressources pour les journalistes</h2>
            <p>Communiqués, dossiers et documents officiels sont accessibles dans les rubriques dédiées. Pour toute demande d&apos;interview ou d&apos;accréditation, contactez le service de la communication.</p>
            <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
              <Link href="/actualites?categorie=communique" className="link-arrow">Communiqués <ArrowRight size={16} /></Link>
              <Link href="/documentation?categorie=publications" className="link-arrow">Publications <ArrowRight size={16} /></Link>
              <Link href="/contact#formulaire" className="link-arrow">Service de la communication <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
