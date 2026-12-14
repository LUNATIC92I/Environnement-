import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { query, queryOne } from "@/lib/db";
import { can, permissionsOf, ROLE_LABELS } from "@/lib/permissions";
import { ENTITIES } from "@/lib/admin/entities";
import { formatDate } from "@/lib/format";
import { CONTACT_SERVICES, label } from "@/lib/taxonomy";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ refus?: string }> }) {
  const user = await requireUser();
  const { refus } = await searchParams;
  const counts = await queryOne<Record<string, string>>(`SELECT
    (SELECT COUNT(*) FROM news WHERE status = 'publie') AS news,
    (SELECT COUNT(*) FROM news WHERE status = 'brouillon') AS drafts,
    (SELECT COUNT(*) FROM pages) AS pages,
    (SELECT COUNT(*) FROM projects) AS projects,
    (SELECT COUNT(*) FROM documents) AS documents,
    (SELECT COALESCE(SUM(downloads), 0) FROM documents) AS downloads,
    (SELECT COUNT(*) FROM media) AS media,
    (SELECT COUNT(*) FROM messages WHERE status = 'nouveau') AS unread,
    (SELECT COUNT(*) FROM news WHERE is_demo) + (SELECT COUNT(*) FROM projects WHERE is_demo) + (SELECT COUNT(*) FROM documents WHERE is_demo) + (SELECT COUNT(*) FROM pages WHERE is_demo) + (SELECT COUNT(*) FROM media WHERE is_demo) AS demo`);
  const c = (k: string) => Number(counts?.[k] ?? 0);
  const [recentNews, recentMessages, minister] = await Promise.all([
    query<{ id: number; title: string; status: string; published_at: Date }>("SELECT id, title, status, published_at FROM news ORDER BY updated_at DESC LIMIT 6"),
    can(user.role, "messages") ? query<{ id: number; subject: string; name: string; service: string; created_at: Date; status: string }>("SELECT id, subject, name, service, created_at, status FROM messages ORDER BY created_at DESC LIMIT 6") : Promise.resolve([]),
    queryOne<{ is_placeholder: boolean }>("SELECT is_placeholder FROM minister WHERE id = 1"),
  ]);

  const kpis = [
    { href: "/admin/actualites", n: c("news"), l: "publications en ligne", perm: "news" as const },
    { href: "/admin/actualites?status=brouillon", n: c("drafts"), l: "brouillons", perm: "news" as const },
    { href: "/admin/pages", n: c("pages"), l: "pages éditoriales", perm: "pages" as const },
    { href: "/admin/projets", n: c("projects"), l: "projets", perm: "projects" as const },
    { href: "/admin/documents", n: c("documents"), l: `documents · ${c("downloads")} téléchargements`, perm: "documents" as const },
    { href: "/admin/medias", n: c("media"), l: "photos et vidéos", perm: "media" as const },
    { href: "/admin/messages?status=nouveau", n: c("unread"), l: "messages non traités", perm: "messages" as const },
  ].filter((k) => can(user.role, k.perm));

  return (
    <>
      <div className="adm-head">
        <div>
          <span className="adm-crumb">Tableau de bord</span>
          <h1>Bonjour, {user.name.split(" ")[0]}</h1>
          <p>Connecté en tant que {ROLE_LABELS[user.role]}.</p>
        </div>
        {can(user.role, "news") && (
          <Link href="/admin/actualites/nouveau" className="btn btn--small">
            Nouvelle publication
          </Link>
        )}
      </div>

      {refus && (
        <div className="alert alert--error" role="alert" style={{ marginBottom: "1.25rem" }}>
          Votre rôle ne permet pas d&apos;accéder à cette section.
        </div>
      )}

      {c("demo") > 0 && (
        <div className="alert alert--info" style={{ marginBottom: "1.25rem" }}>
          <strong>{c("demo")} contenus de démonstration</strong> sont encore en ligne. Ils sont signalés sur le site par la mention « Démonstration » et doivent être remplacés par les contenus officiels avant l&apos;ouverture au public.
          {minister?.is_placeholder && can(user.role, "minister") && (
            <> Le <Link href="/admin/ministre">profil du ministre</Link> contient également des textes provisoires.</>
          )}
        </div>
      )}

      <div className="adm-grid">
        {kpis.map((k) => (
          <Link key={k.href} href={k.href} className="adm-kpi">
            <strong>{k.n}</strong>
            <span>{k.l}</span>
          </Link>
        ))}
      </div>

      <div className="adm-two">
        {can(user.role, "news") && (
          <section className="adm-card">
            <h2>Dernières publications modifiées</h2>
            <ul className="adm-list">
              {recentNews.map((n) => (
                <li key={n.id}>
                  <Link href={`/admin/actualites/${n.id}`}>{n.title}</Link>
                  <span className={`pill ${n.status === "publie" ? "pill--ok" : "pill--warn"}`}>{n.status === "publie" ? "Publié" : "Brouillon"}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        {can(user.role, "messages") && (
          <section className="adm-card">
            <h2>Derniers messages reçus</h2>
            {recentMessages.length ? (
              <ul className="adm-list">
                {recentMessages.map((m) => (
                  <li key={m.id}>
                    <span>
                      <Link href={`/admin/messages/${m.id}`}>{m.subject}</Link>
                      <br />
                      <small className="muted">{m.name} · {label(CONTACT_SERVICES, m.service)} · {formatDate(m.created_at)}</small>
                    </span>
                    {m.status === "nouveau" && <span className="pill pill--warn">Nouveau</span>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">Aucun message pour le moment.</p>
            )}
          </section>
        )}
        <section className="adm-card">
          <h2>Vos droits</h2>
          <p className="muted" style={{ fontSize: "0.88rem" }}>Le rôle {ROLE_LABELS[user.role]} donne accès aux sections suivantes :</p>
          <ul className="adm-list">
            {permissionsOf(user.role).map((p) => {
              const e = ENTITIES.find((x) => x.permission === p);
              const names: Record<string, string> = { minister: "Ministre", settings: "Paramètres institutionnels", audit: "Journal d'activité" };
              return <li key={p}>{e?.label ?? names[p] ?? p}</li>;
            })}
          </ul>
        </section>
      </div>
    </>
  );
}
