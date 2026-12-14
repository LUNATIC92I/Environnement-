import Image from "next/image";
import Link from "next/link";
import type { News, Project } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { NEWS_CATEGORIES, PROJECT_STATUS, PROJECT_THEMES, label } from "@/lib/taxonomy";
import { ArrowRight } from "./Icons";
import { DemoTag } from "./DemoBanner";

const FALLBACK = "/images/savane-acacia.webp";

export function NewsMeta({ item }: { item: News }) {
  return (
    <div className="meta">
      <span className="meta__cat">{label(NEWS_CATEGORIES, item.category)}</span>
      <time dateTime={new Date(item.published_at).toISOString()}>{formatDate(item.published_at)}</time>
      {item.is_demo && <DemoTag />}
    </div>
  );
}

export function NewsCard({ item }: { item: News }) {
  return (
    <Link href={`/actualites/${item.slug}`} className="news-card">
      <div className="news-card__img">
        <Image src={item.image || FALLBACK} alt="" fill sizes="(max-width: 680px) 100vw, (max-width: 980px) 50vw, 33vw" />
      </div>
      <NewsMeta item={item} />
      <h3>{item.title}</h3>
      <p>{item.excerpt}</p>
      <span className="link-arrow">
        Lire l&apos;article <ArrowRight size={16} />
      </span>
    </Link>
  );
}

export function NewsRow({ item }: { item: News }) {
  return (
    <Link href={`/actualites/${item.slug}`} className="news-row">
      <div className="news-row__img">
        <Image src={item.image || FALLBACK} alt="" fill sizes="132px" />
      </div>
      <div>
        <NewsMeta item={item} />
        <h3>{item.title}</h3>
      </div>
    </Link>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projets/${project.slug}`} className="project-card">
      <div className="project-card__img">
        <Image src={project.image || FALLBACK} alt="" fill sizes="(max-width: 680px) 86vw, 33vw" />
        <span className="project-card__status">{label(PROJECT_STATUS, project.status)}</span>
      </div>
      <div className="project-card__body">
        <span className="project-card__theme">{label(PROJECT_THEMES, project.theme)}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="project-card__foot">
          <span>{project.zone.split("\n")[0]}</span>
          {project.is_demo ? <DemoTag /> : <ArrowRight size={16} />}
        </div>
      </div>
    </Link>
  );
}
