import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { SettingsForm } from "@/components/admin/SingletonForms";

export default async function SettingsAdmin() {
  await requireUser("settings");
  const rows = await query<{ key: string; value: string }>("SELECT key, value FROM settings");
  const values = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  return (
    <>
      <div className="adm-head">
        <div>
          <span className="adm-crumb"><Link href="/admin">Tableau de bord</Link></span>
          <h1>Paramètres institutionnels</h1>
          <p>Coordonnées officielles, textes de l&apos;accueil, localisation et réseaux sociaux.</p>
        </div>
      </div>
      <SettingsForm values={values} />
    </>
  );
}
