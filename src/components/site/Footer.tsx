import Link from "next/link";
import type { MenuItem, Settings } from "@/lib/content";
import { Emblem, Flag } from "./Emblem";
import { Facebook, Linkedin, XLogo, Youtube } from "./Icons";

/** Pied de page institutionnel. Les coordonnées proviennent des paramètres administrables. */
export function Footer({ settings, menu }: { settings: Settings; menu: MenuItem[] }) {
  const year = new Date().getFullYear();
  const socials = [
    { key: "social_facebook", label: "Facebook", Icon: Facebook },
    { key: "social_x", label: "X (Twitter)", Icon: XLogo },
    { key: "social_youtube", label: "YouTube", Icon: Youtube },
    { key: "social_linkedin", label: "LinkedIn", Icon: Linkedin },
  ].filter((s) => settings[s.key]);
  const sections = menu.filter((m) => m.children.length > 0);

  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Link href="/" className="brand">
            <Emblem className="brand__mark" />
            <span className="brand__text">
              <span className="brand__ministry">{settings.site_name}</span>
              <span className="brand__country">République du Tchad</span>
            </span>
          </Link>
          <p className="footer__about">{settings.footer_about}</p>
          {socials.length > 0 && (
            <div className="socials" aria-label="Réseaux sociaux officiels">
              {socials.map(({ key, label, Icon }) => (
                <a key={key} href={settings[key]} target="_blank" rel="noopener noreferrer" aria-label={`${label} (nouvelle fenêtre)`}>
                  <Icon />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2>Coordonnées</h2>
          <address>
            <span>{settings.address}</span>
            {settings.postal_box && <span>{settings.postal_box}</span>}
            {settings.phone && <a href={`tel:${settings.phone.replace(/\s/g, "")}`}>{settings.phone}</a>}
            {settings.email && <a href={`mailto:${settings.email}`}>{settings.email}</a>}
            {settings.hours && <span>{settings.hours}</span>}
          </address>
        </div>

        <div>
          <h2>Rubriques</h2>
          <ul>
            {sections.slice(0, 7).map((s) => (
              <li key={s.id}>
                <Link href={s.href}>{s.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2>Liens rapides</h2>
          <ul>
            <li><Link href="/ministre/mot-du-ministre">Mot du ministre</Link></li>
            <li><Link href="/projets">Projets et initiatives</Link></li>
            <li><Link href="/actualites?categorie=communique">Communiqués officiels</Link></li>
            <li><Link href="/documentation?groupe=reglementaire">Textes réglementaires</Link></li>
            <li><Link href="/galerie">Galerie photographique</Link></li>
            <li><Link href="/contact#formulaire">Écrire au ministère</Link></li>
            <li><Link href="/plan-du-site">Plan du site</Link></li>
          </ul>
        </div>
      </div>

      <div className="container footer__republic">
        <div className="footer__republic-id">
          <Flag />
          <strong>République du Tchad</strong>
          <span>Unité · Travail · Progrès</span>
        </div>
        <span>Site officiel du gouvernement de la République du Tchad</span>
      </div>

      <div className="container footer__bottom">
        <span>
          © {year} {settings.site_name}. Tous droits réservés.
        </span>
        <nav className="footer__legal" aria-label="Informations légales">
          <Link href="/mentions-legales">Mentions légales</Link>
          <Link href="/confidentialite">Politique de confidentialité</Link>
          <Link href="/conditions-utilisation">Conditions d&apos;utilisation</Link>
          <Link href="/accessibilite">Accessibilité</Link>
          <Link href="/admin">Espace d&apos;administration</Link>
        </nav>
      </div>
    </footer>
  );
}
