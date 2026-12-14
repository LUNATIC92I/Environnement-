import Image from "next/image";
import Link from "next/link";
import { Parallax } from "@/components/motion/Parallax";
import { HeroText } from "@/components/motion/HeroText";

export type Crumb = { label: string; href?: string };

/** En-tête des pages internes : fil d'Ariane, titre et visuel en profondeur. */
export function PageHero({ title, lead, image, crumbs, compact, eyebrow }: { title: string; lead?: string | null; image?: string | null; crumbs: Crumb[]; compact?: boolean; eyebrow?: string }) {
  return (
    <section className={`page-hero${compact ? " page-hero--compact" : ""}${image ? "" : " page-hero--plain"}`}>
      {image && (
        <Parallax className="page-hero__media" strength={8}>
          <Image src={image} alt="" fill priority sizes="100vw" />
        </Parallax>
      )}
      <div className="container page-hero__content">
        <nav className="breadcrumbs" aria-label="Fil d'Ariane">
          <ol>
            <li>
              <Link href="/">Accueil</Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={i}>{c.href && i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
            ))}
          </ol>
        </nav>
        <HeroText>
          {eyebrow && <span className="eyebrow eyebrow--light">{eyebrow}</span>}
          <h1>{title}</h1>
          {lead && <p className="page-hero__lead">{lead}</p>}
        </HeroText>
      </div>
    </section>
  );
}
