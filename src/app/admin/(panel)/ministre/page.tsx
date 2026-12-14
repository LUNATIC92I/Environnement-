import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { queryOne } from "@/lib/db";
import type { Field } from "@/lib/admin/entities";
import { MinisterForm } from "@/components/admin/SingletonForms";

const FIELDS: Field[] = [
  { name: "full_name", label: "Nom et prénoms", type: "text", required: true, max: 160 },
  { name: "title", label: "Fonction officielle", type: "text", required: true, max: 200 },
  { name: "photo", label: "Photographie officielle", type: "image", full: true, help: "Portrait vertical recommandé (format 4:5)." },
  { name: "message_title", label: "Phrase d'accroche du message", type: "textarea", required: true, max: 300, full: true },
  { name: "message_excerpt", label: "Extrait affiché sur l'accueil", type: "textarea", required: true, max: 2000, full: true, help: "Deux paragraphes courts, séparés par une ligne vide." },
  { name: "message_body", label: "Message intégral", type: "markdown", required: true },
  { name: "biography", label: "Biographie", type: "markdown", required: true },
  { name: "is_placeholder", label: "Contenus provisoires", type: "boolean", help: "Affiche les avertissements « texte provisoire ». À décocher une fois les informations officielles saisies." },
];

export default async function MinisterAdmin() {
  await requireUser("minister");
  const row = await queryOne("SELECT * FROM minister WHERE id = 1");
  return (
    <>
      <div className="adm-head">
        <div>
          <span className="adm-crumb"><Link href="/admin">Tableau de bord</Link></span>
          <h1>Ministre</h1>
          <p>Identité, photographie officielle, message et biographie affichés sur le portail.</p>
        </div>
        <a className="adm-btn" href="/ministre/mot-du-ministre" target="_blank" rel="noopener">Voir sur le site</a>
      </div>
      <MinisterForm fields={FIELDS} values={row ?? {}} />
    </>
  );
}
