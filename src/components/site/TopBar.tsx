import Link from "next/link";
import { Flag } from "./Emblem";

/** Barre institutionnelle : identification de l'État et accès rapides. */
export function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__republic">
          <Flag />
          <strong>République du Tchad</strong>
          <span className="motto" aria-label="Devise nationale : Unité, Travail, Progrès">
            <span>Unité</span>
            <span>Travail</span>
            <span>Progrès</span>
          </span>
        </div>
        <nav className="topbar__links" aria-label="Accès rapides">
          <Link href="/actualites?categorie=communique" className="hide-md">Communiqués</Link>
          <Link href="/documentation">Documentation</Link>
          <Link href="/contact#services">Services aux citoyens</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </div>
  );
}
