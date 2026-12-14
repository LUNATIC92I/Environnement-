import Link from "next/link";
import type { Metadata } from "next";
import { requireUser } from "@/lib/auth";
import { can, ROLE_LABELS, type Permission } from "@/lib/permissions";
import { ENTITIES } from "@/lib/admin/entities";
import { queryOne } from "@/lib/db";
import { Emblem } from "@/components/site/Emblem";
import { AdminNav, type NavGroup } from "@/components/admin/AdminNav";
import { logout } from "../actions";
import "../admin.css";

export const metadata: Metadata = { title: "Administration", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

/** Gabarit de l'espace d'administration : menu filtré selon le rôle. */
export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const unread = can(user.role, "messages") ? Number((await queryOne<{ n: string }>("SELECT COUNT(*) AS n FROM messages WHERE status = 'nouveau'"))?.n ?? 0) : 0;
  const entity = (key: string) => ENTITIES.find((e) => e.key === key)!;
  const item = (key: string, badge?: number) => ({ href: `/admin/${key}`, label: entity(key).label, badge, perm: entity(key).permission });
  const raw: { title: string; items: { href: string; label: string; badge?: number; perm?: Permission }[] }[] = [
    { title: "Pilotage", items: [{ href: "/admin", label: "Tableau de bord" }] },
    { title: "Contenus", items: [item("actualites"), item("pages"), item("projets"), item("domaines"), { href: "/admin/ministre", label: "Ministre", perm: "minister" }, item("agenda")] },
    { title: "Ressources", items: [item("medias"), item("documents"), item("statistiques"), item("messages", unread)] },
    { title: "Configuration", items: [item("menus"), { href: "/admin/parametres", label: "Paramètres institutionnels", perm: "settings" }, item("utilisateurs"), { href: "/admin/journal", label: "Journal d'activité", perm: "audit" }] },
  ];
  const groups: NavGroup[] = raw
    .map((g) => ({ title: g.title, items: g.items.filter((i) => !i.perm || can(user.role, i.perm)).map(({ href, label, badge }) => ({ href, label, badge })) }))
    .filter((g) => g.items.length);

  return (
    <div className="adm">
      <aside className="adm-side">
        <Link href="/admin" className="adm-side__brand">
          <Emblem />
          <div>
            <strong>Administration</strong>
            <span>Portail MEPDD</span>
          </div>
        </Link>
        <AdminNav groups={groups} />
        <div className="adm-side__user">
          <strong>{user.name}</strong>
          {ROLE_LABELS[user.role]}
          <form action={logout}>
            <Link href="/admin/compte">Mon compte</Link>
            <Link href="/" target="_blank">Voir le site</Link>
            <button type="submit">Déconnexion</button>
          </form>
        </div>
      </aside>
      <main className="adm-main" id="contenu">
        {children}
      </main>
    </div>
  );
}
