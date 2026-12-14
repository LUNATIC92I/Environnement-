import { getSettings } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { ContactForm } from "@/components/site/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import Link from "next/link";

export const revalidate = 60;
export const metadata = { title: "Contact", description: "Coordonnées, formulaire de contact, localisation et services aux citoyens du ministère." };

const SERVICES = [
  ["Autorisations de pêche", "Délivrance et renouvellement des permis de pêche, enregistrement des embarcations et agréments des mareyeurs.", "/peche-aquaculture/reglementation-et-autorisations"],
  ["Évaluation environnementale", "Dépôt des études et notices d'impact environnemental et social, suivi des procédures de validation.", "/environnement/evaluation-environnementale"],
  ["Exploitation forestière", "Permis de coupe, autorisations de transport de produits forestiers et de carbonisation.", "/environnement/gestion-des-forets"],
  ["Signalement", "Signalement d'une atteinte à l'environnement : pollution, braconnage, coupe illicite, pêche prohibée.", "#formulaire"],
  ["Documentation administrative", "Accès aux textes officiels, formulaires et rapports publics du ministère.", "/documentation"],
  ["Éducation environnementale", "Demandes d'intervention en milieu scolaire, partenariats associatifs et campagnes de sensibilisation.", "/developpement-durable/education-environnementale"],
];

export default async function ContactPage() {
  const s = await getSettings();
  const lat = Number(s.map_lat || 12.1131);
  const lon = Number(s.map_lon || 15.0491);
  const bbox = `${lon - 0.03},${lat - 0.018},${lon + 0.03},${lat + 0.018}`;
  return (
    <>
      <PageHero title="Contact" lead="Les services du ministère sont à l'écoute des citoyens, des professionnels de la pêche, des collectivités, des partenaires et de la presse." image="/images/poignee-main.webp" crumbs={[{ label: "Contact" }]} compact />

      <section className="section" id="coordonnees">
        <div className="container contact-grid">
          <Reveal>
            <div className="contact-card">
              <h2>Coordonnées</h2>
              <p>{s.site_name}</p>
              <dl>
                <dt>Adresse</dt>
                <dd>{s.address}{s.postal_box ? <><br />{s.postal_box}</> : null}</dd>
                <dt>Téléphone</dt>
                <dd><a href={`tel:${(s.phone ?? "").replace(/\s/g, "")}`}>{s.phone}</a></dd>
                <dt>Courriel</dt>
                <dd><a href={`mailto:${s.email}`}>{s.email}</a></dd>
                <dt>Horaires d&apos;accueil</dt>
                <dd>{s.hours}</dd>
              </dl>
              {s.contact_placeholder === "1" && (
                <p style={{ marginTop: "1.5rem", fontSize: "0.85rem", color: "var(--sand)" }}>
                  Coordonnées provisoires, à confirmer par le ministère avant la mise en service du portail.
                </p>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div id="formulaire">
              <span className="eyebrow">Formulaire de contact</span>
              <h2 className="section-title" style={{ fontSize: "clamp(1.6rem,2.8vw,2.3rem)" }}>Écrire au ministère</h2>
              <p className="muted">Votre demande est transmise au service compétent. Les informations recueillies sont traitées de manière confidentielle.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--mist" id="localisation">
        <div className="container">
          <Reveal className="section__head">
            <div className="section__head-text">
              <span className="eyebrow">Localisation</span>
              <h2 className="section-title">Nous trouver à N&apos;Djamena</h2>
            </div>
            <a className="link-arrow" href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=16/${lat}/${lon}`} target="_blank" rel="noopener noreferrer">
              Ouvrir la carte en grand
            </a>
          </Reveal>
          <Reveal>
            <iframe className="map-frame" title="Carte de localisation du ministère" loading="lazy" src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`} />
            <p className="figcaption" style={{ marginTop: "0.75rem" }}>{s.map_note}</p>
          </Reveal>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <Reveal className="section__head">
            <div className="section__head-text">
              <span className="eyebrow">Services aux citoyens</span>
              <h2 className="section-title">Vos démarches auprès du ministère</h2>
            </div>
            <p className="lead">Les principales démarches sont décrites dans les rubriques thématiques. Le formulaire ci-dessus permet d&apos;obtenir une orientation personnalisée.</p>
          </Reveal>
          <Stagger className="services">
            {SERVICES.map(([t, d, href]) => (
              <StaggerItem key={t} className="service">
                <h3>{t}</h3>
                <p>{d}</p>
                <Link href={href} className="link-arrow">En savoir plus</Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
