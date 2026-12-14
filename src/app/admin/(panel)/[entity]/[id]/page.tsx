import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getEntity } from "@/lib/admin/entities";
import { getRow } from "@/lib/admin/crud";
import { serializeRow } from "@/lib/admin/serialize";
import { formatDate, formatTime } from "@/lib/format";
import { CONTACT_SERVICES, label } from "@/lib/taxonomy";
import { EntityForm } from "@/components/admin/EntityForm";
import { saveEntity } from "../../../actions";
import { menuParents } from "../parents";

type Props = { params: Promise<{ entity: string; id: string }>; searchParams: Promise<{ cree?: string }> };

export default async function EditEntity({ params, searchParams }: Props) {
  const { entity: key, id: rawId } = await params;
  const entity = getEntity(key);
  const id = Number(rawId);
  if (!entity || !Number.isInteger(id) || id <= 0) notFound();
  await requireUser(entity.permission);
  const row = await getRow(entity, id);
  if (!row) notFound();
  const { cree } = await searchParams;
  const parents = entity.table === "menu_items" ? await menuParents(id) : undefined;
  const title = String(row[entity.titleField] ?? entity.singular);

  return (
    <>
      <div className="adm-head">
        <div>
          <span className="adm-crumb">
            <Link href="/admin">Tableau de bord</Link> / <Link href={`/admin/${entity.key}`}>{entity.label}</Link>
          </span>
          <h1>{title}</h1>
          {row.is_demo ? <span className="tag-demo">Contenu de démonstration</span> : null}
        </div>
      </div>

      {entity.table === "messages" && (
        <section className="adm-card" style={{ marginBottom: "1.25rem" }}>
          <dl style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: "0.5rem 1rem", margin: 0 }}>
            <dt className="muted">Expéditeur</dt>
            <dd style={{ margin: 0 }}>{String(row.name)}</dd>
            <dt className="muted">Courriel</dt>
            <dd style={{ margin: 0 }}><a href={`mailto:${row.email}?subject=${encodeURIComponent(`Re : ${row.subject}`)}`}>{String(row.email)}</a></dd>
            <dt className="muted">Téléphone</dt>
            <dd style={{ margin: 0 }}>{row.phone ? String(row.phone) : "Non renseigné"}</dd>
            <dt className="muted">Objet</dt>
            <dd style={{ margin: 0 }}>{label(CONTACT_SERVICES, String(row.service))}</dd>
            <dt className="muted">Reçu le</dt>
            <dd style={{ margin: 0 }}>{formatDate(row.created_at as Date)} à {formatTime(row.created_at as Date)}</dd>
          </dl>
          <hr style={{ border: 0, borderTop: "1px solid var(--line)", margin: "1.25rem 0" }} />
          <p style={{ whiteSpace: "pre-wrap", margin: 0 }}>{String(row.body)}</p>
        </section>
      )}

      <EntityForm
        fields={entity.fields}
        values={serializeRow(entity.fields, row)}
        action={saveEntity.bind(null, entity.key, id)}
        backHref={`/admin/${entity.key}`}
        publicUrl={entity.publicUrl?.(row) ?? null}
        parents={parents}
        created={cree === "1"}
      />
    </>
  );
}
