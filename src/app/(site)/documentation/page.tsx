import Link from "next/link";
import { documentYears, listDocuments, resolveDocCategories } from "@/lib/content";
import { DOCUMENT_CATEGORIES, DOCUMENT_GROUPS, label } from "@/lib/taxonomy";
import { formatDate, formatSize } from "@/lib/format";
import { PageHero } from "@/components/site/PageHero";
import { DemoBanner, DemoTag } from "@/components/site/DemoBanner";
import { Download, Eye, Search } from "@/components/site/Icons";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export const revalidate = 60;
export const metadata = { title: "Documentation", description: "Lois, décrets, arrêtés, rapports, politiques nationales et publications du ministère à consulter et télécharger." };

type Props = { searchParams: Promise<{ q?: string; categorie?: string; groupe?: string; annee?: string; format?: string; tri?: string }> };

export default async function DocumentationPage({ searchParams }: Props) {
  const sp = await searchParams;
  const q = sp.q?.trim().slice(0, 100) || undefined;
  const categories = resolveDocCategories(sp.categorie, sp.groupe).filter((c) => c in DOCUMENT_CATEGORIES);
  const year = Number(sp.annee) || undefined;
  const format = sp.format && /^[a-z]{2,5}$/i.test(sp.format) ? sp.format : undefined;
  const [docs, years] = await Promise.all([listDocuments({ q, categories, year, format, sort: sp.tri }), documentYears()]);
  const groupLabel = sp.groupe && DOCUMENT_GROUPS[sp.groupe]?.label;
  const title = groupLabel ?? (categories.length === 1 ? label(DOCUMENT_CATEGORIES, categories[0]) : "Documentation");
  const singleCat = categories.length === 1 ? categories[0] : "";

  return (
    <>
      <PageHero
        title={title}
        lead="Consultez et téléchargez les textes réglementaires, rapports, politiques nationales, stratégies sectorielles et publications du ministère."
        image="/images/signature.webp"
        crumbs={title === "Documentation" ? [{ label: "Documentation" }] : [{ label: "Documentation", href: "/documentation" }, { label: title }]}
        compact
      />
      <section className="section" style={{ paddingTop: "3rem" }}>
        <div className="container">
          <form className="search-panel" action="/documentation" role="search" aria-label="Recherche avancée de documents">
            {sp.groupe && <input type="hidden" name="groupe" value={sp.groupe} />}
            <div className="field">
              <label htmlFor="doc-q">Mots-clés</label>
              <input id="doc-q" className="input" type="search" name="q" defaultValue={q} placeholder="Titre, référence, sujet…" maxLength={100} />
            </div>
            <div className="field">
              <label htmlFor="doc-cat">Catégorie</label>
              <select id="doc-cat" name="categorie" className="select" defaultValue={singleCat}>
                <option value="">Toutes</option>
                {Object.entries(DOCUMENT_CATEGORIES).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="doc-year">Année</label>
              <select id="doc-year" name="annee" className="select" defaultValue={year ?? ""}>
                <option value="">Toutes</option>
                {years.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="doc-sort">Trier par</label>
              <select id="doc-sort" name="tri" className="select" defaultValue={sp.tri ?? ""}>
                <option value="">Plus récents</option>
                <option value="ancien">Plus anciens</option>
                <option value="titre">Titre (A à Z)</option>
                <option value="populaire">Plus téléchargés</option>
              </select>
            </div>
            <button type="submit" className="btn">
              <Search /> Rechercher
            </button>
          </form>

          <nav className="filters" aria-label="Catégories de documents">
            <Link href="/documentation" className={`chip${!categories.length ? " is-active" : ""}`}>Tous les documents</Link>
            <Link href="/documentation?groupe=reglementaire" className={`chip${sp.groupe === "reglementaire" ? " is-active" : ""}`}>Textes réglementaires</Link>
            {Object.entries(DOCUMENT_CATEGORIES).map(([k, v]) => (
              <Link key={k} href={`/documentation?categorie=${k}`} className={`chip${singleCat === k && !sp.groupe ? " is-active" : ""}`}>{v}</Link>
            ))}
          </nav>

          {docs.some((d) => d.is_demo) && (
            <DemoBanner>
              <strong>Documents de démonstration.</strong> Les fichiers proposés sont des modèles sans valeur juridique. Ils doivent être remplacés par les textes officiels publiés au Journal officiel et les rapports validés par le ministère.
            </DemoBanner>
          )}

          <p className="muted" aria-live="polite">{docs.length} document{docs.length > 1 ? "s" : ""}{q ? ` pour « ${q} »` : ""}</p>
          {docs.length ? (
            <Stagger className="doc-list" key={JSON.stringify(sp)}>
              {docs.map((d) => (
                <StaggerItem key={d.id} className="doc">
                  <span className="doc__icon" aria-hidden="true">{d.file_format}</span>
                  <div>
                    <h2 className="doc__title">{d.title}</h2>
                    {d.description && <p className="doc__desc">{d.description}</p>}
                    <div className="meta">
                      <span className="meta__cat">{label(DOCUMENT_CATEGORIES, d.category)}</span>
                      {d.reference && <span>{d.reference}</span>}
                      <span>Publié le {formatDate(d.published_on)}</span>
                      <span>{d.file_format} · {formatSize(d.file_size)}</span>
                      {d.is_demo && <DemoTag />}
                    </div>
                  </div>
                  <div className="doc__actions">
                    <a href={`/documents/${d.id}/telecharger?apercu=1`} className="btn btn--outline btn--small" target="_blank" rel="noopener" aria-label={`Consulter en ligne : ${d.title}`}>
                      <Eye size={16} /> Consulter
                    </a>
                    <a href={`/documents/${d.id}/telecharger`} className="btn btn--small" aria-label={`Télécharger : ${d.title}`}>
                      <Download size={16} /> Télécharger
                    </a>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          ) : (
            <div className="empty">
              <h3>Aucun document trouvé</h3>
              <p>Modifiez vos critères de recherche ou consultez l&apos;ensemble des documents.</p>
              <Link href="/documentation" className="btn btn--outline">Réinitialiser la recherche</Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
