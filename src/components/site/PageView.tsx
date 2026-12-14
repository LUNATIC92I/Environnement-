import Link from "next/link";
import { notFound } from "next/navigation";
import { getMenuSection, getPage, getSectionPages, type MenuItem, type Page } from "@/lib/content";
import { headings, plainText } from "@/lib/markdown";
import { slugify } from "@/lib/format";
import { PageHero } from "./PageHero";
import { Prose } from "./Prose";
import { SideNav } from "./SideNav";
import { DemoBanner } from "./DemoBanner";
import { ArrowRight } from "./Icons";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

/** Encadré latéral optionnel d'une page (contacts utiles, repères…). */
function Aside({ page }: { page: Page }) {
  if (!page.aside_title || !page.aside_body) return null;
  return (
    <div className="side-box">
      <h2>{page.aside_title}</h2>
      <Prose source={page.aside_body} className="" />
    </div>
  );
}

/** Sommaire automatique à partir des intertitres de niveau 2. */
function Toc({ body }: { body: string }) {
  const hs = headings(body);
  if (hs.length < 3) return null;
  return (
    <nav className="toc" aria-label="Sommaire de la page">
      <strong>Sommaire</strong>
      <ol>
        {hs.map((h) => (
          <li key={h}>
            <a href={`#${slugify(h)}`}>{h}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Page éditoriale d'une rubrique (ex. /environnement/gestion-des-forets). */
export async function EditorialPage({ section, slug }: { section: string; slug: string }) {
  const [page, menuSection, sectionIndex] = await Promise.all([getPage(section, slug), getMenuSection(`/${section}`), getPage(section, "index")]);
  if (!page) notFound();
  const path = `/${section}/${slug}`;
  return (
    <>
      <PageHero
        title={page.title}
        lead={page.summary}
        image={page.image}
        eyebrow={menuSection?.label ?? sectionIndex?.title}
        crumbs={[{ label: menuSection?.label ?? sectionIndex?.title ?? section, href: `/${section}` }, { label: page.title }]}
      />
      <div className="container page-layout">
        <SideNav section={menuSection} current={path}>
          <Aside page={page} />
        </SideNav>
        <Reveal>
          {page.is_demo && <DemoBanner />}
          <Toc body={page.body} />
          <Prose source={page.body} />
          <RelatedSiblings section={menuSection} current={path} />
        </Reveal>
      </div>
    </>
  );
}

function RelatedSiblings({ section, current }: { section: MenuItem | null; current: string }) {
  if (!section) return null;
  const idx = section.children.findIndex((c) => c.href === current);
  const next = section.children[idx + 1] ?? section.children[0];
  if (!next || next.href === current) return null;
  return (
    <div style={{ marginTop: "3.5rem", paddingTop: "2rem", borderTop: "1px solid var(--line)" }}>
      <span className="eyebrow">Poursuivre la lecture</span>
      <p style={{ margin: 0 }}>
        <Link href={next.href} className="link-arrow" style={{ fontSize: "1.15rem" }}>
          {next.label} <ArrowRight size={16} />
        </Link>
      </p>
    </div>
  );
}

/** Page d'accueil d'une rubrique (ex. /environnement) ou page autonome (ex. /mentions-legales). */
export async function SectionPage({ section }: { section: string }) {
  const [page, menuSection, children] = await Promise.all([getPage(section, "index"), getMenuSection(`/${section}`), getSectionPages(section)]);
  if (!page) notFound();
  const links = menuSection?.children.length
    ? menuSection.children.map((c) => {
        const p = children.find((x) => `/${section}/${x.slug}` === c.href);
        return { href: c.href, title: c.label, text: c.description || (p ? plainText(p.summary, 160) : "") };
      })
    : children.map((p) => ({ href: `/${section}/${p.slug}`, title: p.title, text: plainText(p.summary, 160) }));

  return (
    <>
      <PageHero title={page.title} lead={page.summary} image={page.image} crumbs={[{ label: page.title }]} eyebrow={menuSection ? "Rubrique" : undefined} />
      <div className={`container ${menuSection ? "page-layout" : "section container--narrow"}`}>
        {menuSection && <SideNav section={menuSection} current={`/${section}`}><Aside page={page} /></SideNav>}
        <div>
          {page.is_demo && <DemoBanner />}
          <Reveal>
            <Prose source={page.body} />
          </Reveal>
          {links.length > 0 && (
            <Stagger className="subpages">
              {links.map((l) => (
                <StaggerItem key={l.href}>
                  <Link href={l.href} className="subpage" style={{ height: "100%" }}>
                    <h3>{l.title}</h3>
                    {l.text && <p>{l.text}</p>}
                    <span className="link-arrow">
                      Consulter <ArrowRight size={16} />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </div>
    </>
  );
}

export async function pageMetadata(section: string, slug: string) {
  const page = await getPage(section, slug);
  if (!page) return { title: "Page introuvable" };
  return {
    title: page.title,
    description: plainText(page.summary, 160),
    alternates: { canonical: slug === "index" ? `/${section}` : `/${section}/${slug}` },
    openGraph: { title: page.title, description: plainText(page.summary, 160), images: page.image ? [page.image] : undefined },
  };
}
