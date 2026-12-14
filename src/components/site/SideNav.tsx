import Link from "next/link";
import type { MenuItem } from "@/lib/content";

/** Navigation latérale entre les pages d'une même rubrique. */
export function SideNav({ section, current, children }: { section: MenuItem | null; current: string; children?: React.ReactNode }) {
  if (!section) return <aside>{children}</aside>;
  return (
    <aside className="side-nav" aria-label={`Rubrique ${section.label}`}>
      <p className="side-nav__title">{section.label}</p>
      <ul>
        <li>
          <Link href={section.href} aria-current={current === section.href ? "page" : undefined}>
            Vue d&apos;ensemble
          </Link>
        </li>
        {section.children.map((c) => (
          <li key={c.id}>
            <Link href={c.href} aria-current={current === c.href ? "page" : undefined}>
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
      {children}
    </aside>
  );
}
