"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavGroup = { title: string; items: { href: string; label: string; badge?: number }[] };

export function AdminNav({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname();
  return (
    <nav className="adm-nav" aria-label="Navigation de l'administration">
      {groups.map((g) => (
        <div key={g.title} style={{ display: "contents" }}>
          <p className="adm-nav__title">{g.title}</p>
          {g.items.map((i) => {
            const active = i.href === "/admin" ? pathname === "/admin" : pathname === i.href || pathname.startsWith(`${i.href}/`);
            return (
              <Link key={i.href} href={i.href} aria-current={active ? "page" : undefined}>
                {i.label}
                {i.badge ? <span className="adm-badge">{i.badge}</span> : null}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
