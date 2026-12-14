import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getEntity, optionLabel } from "@/lib/admin/entities";
import { listRows } from "@/lib/admin/crud";
import { formatDate, formatShortDate, formatTime } from "@/lib/format";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { deleteEntity } from "../../actions";

type Props = { params: Promise<{ entity: string }>; searchParams: Promise<Record<string, string | undefined>> };

const MESSAGES: Record<string, string> = {
  supprime: "Élément supprimé.",
  self: "Vous ne pouvez pas supprimer votre propre compte.",
  "dernier-admin": "Impossible de supprimer le dernier administrateur actif.",
};

export default async function EntityList({ params, searchParams }: Props) {
  const { entity: key } = await params;
  const entity = getEntity(key);
  if (!entity) notFound();
  await requireUser(entity.permission);
  const sp = await searchParams;
  const q = sp.q?.trim().slice(0, 100);
  const filters = Object.fromEntries((entity.filters ?? []).map((f) => [f.name, sp[f.name] ?? ""]));
  const { rows, total, pages, page } = await listRows(entity, { q, page: Number(sp.page) || 1, filters });
  const notice = sp.supprime ? MESSAGES.supprime : sp.erreur ? MESSAGES[sp.erreur] : null;
  const qs = (p: number) => {
    const u = new URLSearchParams();
    if (q) u.set("q", q);
    Object.entries(filters).forEach(([k, v]) => v && u.set(k, v));
    u.set("page", String(p));
    return `?${u}`;
  };

  return (
    <>
      <div className="adm-head">
        <div>
          <span className="adm-crumb"><Link href="/admin">Tableau de bord</Link></span>
          <h1>{entity.label}</h1>
          <p>{entity.description}</p>
        </div>
        {!entity.readOnly && (
          <Link href={`/admin/${entity.key}/nouveau`} className="btn btn--small">
            {entity.feminine ? "Nouvelle" : "Nouvel"} {entity.singular}
          </Link>
        )}
      </div>

      {notice && (
        <div className={`alert ${sp.erreur ? "alert--error" : "alert--success"}`} role="status" style={{ marginBottom: "1rem" }}>
          {notice}
        </div>
      )}

      <form className="adm-toolbar" role="search">
        <div className="field">
          <label htmlFor="q" className="sr-only">Rechercher</label>
          <input id="q" name="q" type="search" className="input" placeholder="Rechercher…" defaultValue={q} />
        </div>
        {entity.filters?.map((f) => (
          <div className="field" key={f.name}>
            <label htmlFor={`flt-${f.name}`} className="sr-only">{f.label}</label>
            <select id={`flt-${f.name}`} name={f.name} className="select" defaultValue={filters[f.name]}>
              <option value="">{f.label} : tous</option>
              {Object.entries(f.options).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
        ))}
        <button className="adm-btn" type="submit">Filtrer</button>
        <span className="muted" style={{ marginLeft: "auto", fontSize: "0.85rem" }}>{total} élément{total > 1 ? "s" : ""}</span>
      </form>

      <div className="adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              {entity.columns.map((c) => (
                <th key={c.name} scope="col">{c.label}</th>
              ))}
              <th scope="col"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const id = Number(row.id);
              const remove = deleteEntity.bind(null, entity.key, id);
              const url = entity.publicUrl?.(row);
              return (
                <tr key={id}>
                  {entity.columns.map((c, i) => {
                    const v = row[c.name];
                    let content: React.ReactNode = v === null || v === undefined || v === "" ? <span className="muted">·</span> : String(v);
                    if (c.format === "image") content = v ? <div className="adm-thumb"><Image src={String(v)} alt="" fill sizes="56px" /></div> : <div className="adm-thumb" />;
                    else if (c.format === "date" && v) content = formatShortDate(v as Date);
                    else if (c.format === "datetime" && v) content = `${formatShortDate(v as Date)} ${formatTime(v as Date)}`;
                    else if (c.format === "bool") content = <span className={`pill ${v ? "pill--ok" : ""}`}>{v ? "Oui" : "Non"}</span>;
                    else if (c.format === "option") content = optionLabel(entity, c.name, v);
                    else if (c.format === "status") content = <span className={`pill ${v === "publie" ? "pill--ok" : "pill--warn"}`}>{optionLabel(entity, c.name, v)}</span>;
                    const isTitle = c.name === entity.titleField || (i === 0 && c.format !== "image") || (i === 1 && entity.columns[0].format === "image");
                    return (
                      <td key={c.name}>
                        {isTitle ? (
                          <Link className="adm-title" href={`/admin/${entity.key}/${id}`}>{content}</Link>
                        ) : (
                          content
                        )}
                        {isTitle && row.is_demo ? <> <span className="tag-demo">Démo</span></> : null}
                      </td>
                    );
                  })}
                  <td>
                    <div className="adm-actions">
                      {url && <a className="adm-btn" href={url} target="_blank" rel="noopener" aria-label="Voir sur le site">Voir</a>}
                      <Link className="adm-btn" href={`/admin/${entity.key}/${id}`}>{entity.readOnly ? "Ouvrir" : "Modifier"}</Link>
                      <form action={remove}>
                        <ConfirmButton className="adm-btn adm-btn--danger" message={`Supprimer définitivement « ${String(row[entity.titleField] ?? "")} » ?`}>
                          Supprimer
                        </ConfirmButton>
                      </form>
                    </div>
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={entity.columns.length + 1} className="muted" style={{ textAlign: "center", padding: "2.5rem" }}>
                  Aucun élément.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <nav className="pagination" aria-label="Pagination">
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <Link key={p} href={qs(p)} aria-current={p === page ? "page" : undefined}>{p}</Link>
          ))}
        </nav>
      )}
      <p className="muted" style={{ fontSize: "0.8rem", marginTop: "1rem" }}>Dernière consultation : {formatDate(new Date())}</p>
    </>
  );
}
