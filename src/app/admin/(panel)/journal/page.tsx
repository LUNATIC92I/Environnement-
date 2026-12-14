import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { formatShortDate, formatTime } from "@/lib/format";

export default async function AuditPage() {
  await requireUser("audit");
  const rows = await query<{ id: number; action: string; entity: string; entity_id: string | null; details: string | null; created_at: Date; name: string | null }>(
    "SELECT a.*, u.name FROM audit_log a LEFT JOIN users u ON u.id = a.user_id ORDER BY a.created_at DESC LIMIT 200",
  );
  return (
    <>
      <div className="adm-head">
        <div>
          <span className="adm-crumb"><Link href="/admin">Tableau de bord</Link></span>
          <h1>Journal d&apos;activité</h1>
          <p>Les 200 dernières opérations effectuées dans l&apos;administration.</p>
        </div>
      </div>
      <div className="adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Utilisateur</th>
              <th scope="col">Action</th>
              <th scope="col">Contenu</th>
              <th scope="col">Détail</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{formatShortDate(r.created_at)} {formatTime(r.created_at)}</td>
                <td>{r.name ?? "Compte supprimé"}</td>
                <td><span className="pill">{r.action}</span></td>
                <td>{r.entity}{r.entity_id ? ` #${r.entity_id}` : ""}</td>
                <td>{r.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
