import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero title="Page introuvable" lead="La page demandée n'existe pas ou a été déplacée." crumbs={[{ label: "Page introuvable" }]} compact />
      <div className="container section">
        <p className="lead">Vous pouvez revenir à l&apos;accueil, utiliser la recherche ou consulter le plan du site.</p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Link className="btn" href="/">Retour à l&apos;accueil</Link>
          <Link className="btn btn--outline" href="/plan-du-site">Plan du site</Link>
        </div>
      </div>
    </>
  );
}
