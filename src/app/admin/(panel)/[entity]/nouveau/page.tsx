import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getEntity } from "@/lib/admin/entities";
import { toLocalInput } from "@/lib/admin/serialize";
import { EntityForm } from "@/components/admin/EntityForm";
import { saveEntity } from "../../../actions";
import { menuParents } from "../parents";

export default async function NewEntity({ params }: { params: Promise<{ entity: string }> }) {
  const { entity: key } = await params;
  const entity = getEntity(key);
  if (!entity || entity.readOnly) notFound();
  await requireUser(entity.permission);
  const defaults: Record<string, unknown> = {};
  for (const f of entity.fields) {
    if (f.default !== undefined) defaults[f.name] = f.default;
    if (f.type === "datetime" && f.required) defaults[f.name] = toLocalInput(new Date());
    if (f.type === "date" && f.required) defaults[f.name] = new Date().toISOString().slice(0, 10);
  }
  const parents = entity.table === "menu_items" ? await menuParents() : undefined;
  return (
    <>
      <div className="adm-head">
        <div>
          <span className="adm-crumb">
            <Link href="/admin">Tableau de bord</Link> / <Link href={`/admin/${entity.key}`}>{entity.label}</Link>
          </span>
          <h1>{entity.feminine ? "Nouvelle" : "Nouvel"} {entity.singular}</h1>
        </div>
      </div>
      <EntityForm fields={entity.fields} values={defaults} action={saveEntity.bind(null, entity.key, null)} backHref={`/admin/${entity.key}`} parents={parents} />
    </>
  );
}
