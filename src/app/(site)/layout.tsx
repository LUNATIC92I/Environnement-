import { Header } from "@/components/site/Header";
import { TopBar } from "@/components/site/TopBar";
import { Footer } from "@/components/site/Footer";
import { ToTop } from "@/components/site/ToTop";
import { RouteProgress } from "@/components/site/RouteProgress";
import { Suspense } from "react";
import { getMenu, getSettings } from "@/lib/content";

/** Gabarit commun à toutes les pages publiques du portail. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [menu, settings] = await Promise.all([getMenu(), getSettings()]);
  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu principal
      </a>
      <Suspense fallback={null}>
        <RouteProgress />
      </Suspense>
      <TopBar />
      <Header menu={menu} siteName={settings.site_name} />
      <main id="contenu" tabIndex={-1}>
        {children}
      </main>
      <Footer settings={settings} menu={menu} />
      <ToTop />
    </>
  );
}
