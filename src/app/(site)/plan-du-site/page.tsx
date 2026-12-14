import Link from "next/link";
import { getMenu } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";

export const revalidate = 300;
export const metadata = { title: "Plan du site" };

export default async function SitemapPage() {
  const menu = await getMenu();
  return (
    <>
      <PageHero title="Plan du site" lead="L'ensemble des rubriques et pages du portail." crumbs={[{ label: "Plan du site" }]} compact />
      <section className="section">
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "2.5rem" }}>
          {menu.map((m) => (
            <div key={m.id}>
              <h2 style={{ fontSize: "1.25rem" }}><Link href={m.href}>{m.label}</Link></h2>
              <ul style={{ paddingLeft: "1.1rem" }}>
                {m.children.map((c) => (
                  <li key={c.id}><Link href={c.href}>{c.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 style={{ fontSize: "1.25rem" }}>Informations</h2>
            <ul style={{ paddingLeft: "1.1rem" }}>
              <li><Link href="/projets">Projets et initiatives</Link></li>
              <li><Link href="/recherche">Recherche</Link></li>
              <li><Link href="/mentions-legales">Mentions légales</Link></li>
              <li><Link href="/confidentialite">Politique de confidentialité</Link></li>
              <li><Link href="/conditions-utilisation">Conditions d&apos;utilisation</Link></li>
              <li><Link href="/accessibilite">Accessibilité</Link></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
