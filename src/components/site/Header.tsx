"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MenuItem } from "@/lib/content";
import { Emblem } from "./Emblem";
import { ChevronDown, Close, Menu, Search } from "./Icons";

/** Visuel associé à chaque rubrique dans le méga-menu. */
const SECTION_IMAGES: Record<string, string> = {
  "/ministere": "/images/poignee-main.webp",
  "/ministre": "/images/micro.webp",
  "/environnement": "/images/foret-brume.webp",
  "/peche-aquaculture": "/images/plan-eau.webp",
  "/developpement-durable": "/images/solaire.webp",
  "/actualites": "/images/conference.webp",
  "/documentation": "/images/signature.webp",
  "/contact": "/images/reunion.webp",
};

const ease = [0.22, 1, 0.36, 1] as const;

export function Header({ menu, siteName }: { menu: MenuItem[]; siteName: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState<number | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [drawerGroup, setDrawerGroup] = useState<number | null>(null);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fermeture des menus à chaque changement de page.
  useEffect(() => {
    setOpen(null);
    setDrawer(false);
    setSearch(false);
  }, [pathname]);

  const closeAll = useCallback(() => {
    setOpen(null);
    setDrawer(false);
    setSearch(false);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeAll]);

  useEffect(() => {
    document.body.style.overflow = drawer || search ? "hidden" : "";
    if (search) setTimeout(() => searchInput.current?.focus(), 80);
  }, [drawer, search]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  const enter = (id: number) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(id);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  const submitSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get("q")?.toString().trim();
    if (q) router.push(`/recherche?q=${encodeURIComponent(q)}`);
  };

  return (
    <>
      <header className={`header${scrolled ? " is-scrolled" : ""}`} onMouseLeave={leave}>
        <div className="container header__bar">
          <Link href="/" className="brand" aria-label={`${siteName}, retour à l'accueil`}>
            <Emblem className="brand__mark" />
            <span className="brand__text">
              <span className="brand__ministry">{siteName}</span>
              <span className="brand__country">République du Tchad</span>
            </span>
          </Link>
          <div className="header__tools">
            <button type="button" className="icon-btn" onClick={() => setSearch(true)} aria-label="Rechercher sur le portail">
              <Search size={20} />
            </button>
            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => setDrawer(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={drawer}
              aria-controls="menu-mobile"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        <nav className="nav" aria-label="Navigation principale">
          <div className="container">
            <ul className="nav__list">
              {menu.map((item) => {
                const hasChildren = item.children.length > 0;
                const expanded = open === item.id;
                return (
                  <li key={item.id} className="nav__item" onMouseEnter={() => (hasChildren ? enter(item.id) : setOpen(null))}>
                    {hasChildren ? (
                      <button
                        type="button"
                        className={`nav__link${isActive(item.href) ? " is-active" : ""}`}
                        aria-expanded={expanded}
                        aria-controls={`mega-${item.id}`}
                        onClick={() => setOpen(expanded ? null : item.id)}
                      >
                        {item.label}
                        <ChevronDown className="nav__chevron" />
                      </button>
                    ) : (
                      <Link href={item.href} className={`nav__link${isActive(item.href) ? " is-active" : ""}`} aria-current={isActive(item.href) ? "page" : undefined}>
                        {item.label}
                      </Link>
                    )}
                    <AnimatePresence>
                      {hasChildren && expanded && (
                        <motion.div
                          id={`mega-${item.id}`}
                          className="mega"
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6, transition: { duration: 0.18 } }}
                          transition={{ duration: 0.35, ease }}
                          onMouseEnter={() => enter(item.id)}
                        >
                          <div className="container mega__inner">
                            <div className="mega__intro">
                              <h2>{item.label}</h2>
                              {item.description && <p>{item.description}</p>}
                              <Link href={item.href} className="link-arrow">
                                Vue d&apos;ensemble de la rubrique
                              </Link>
                            </div>
                            <ul className="mega__links">
                              {item.children.map((c, i) => (
                                <motion.li key={c.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i, duration: 0.35, ease }}>
                                  <Link href={c.href} aria-current={pathname === c.href ? "page" : undefined}>
                                    {c.label}
                                    {c.description && <span>{c.description}</span>}
                                  </Link>
                                </motion.li>
                              ))}
                            </ul>
                            <div className="mega__figure">
                              <Image src={SECTION_IMAGES[item.href] ?? "/images/savane-acacia.webp"} alt="" fill sizes="280px" />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </header>

      {/* Menu mobile */}
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.div
              id="menu-mobile"
              className="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu principal"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease }}
            >
              <div className="drawer__head">
                <Link href="/" className="brand" onClick={() => setDrawer(false)}>
                  <Emblem className="brand__mark" />
                  <span className="brand__country">Menu</span>
                </Link>
                <button type="button" className="icon-btn" onClick={() => setDrawer(false)} aria-label="Fermer le menu">
                  <Close size={22} />
                </button>
              </div>
              <div className="drawer__body">
                {menu.map((item) => (
                  <div key={item.id} className="drawer__group">
                    {item.children.length ? (
                      <>
                        <button
                          type="button"
                          className="drawer__toggle"
                          aria-expanded={drawerGroup === item.id}
                          onClick={() => setDrawerGroup(drawerGroup === item.id ? null : item.id)}
                        >
                          {item.label}
                          <ChevronDown className="nav__chevron" size={16} />
                        </button>
                        <AnimatePresence initial={false}>
                          {drawerGroup === item.id && (
                            <motion.ul
                              className="drawer__sub"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35, ease }}
                            >
                              <li>
                                <Link href={item.href}>Vue d&apos;ensemble</Link>
                              </li>
                              {item.children.map((c) => (
                                <li key={c.id}>
                                  <Link href={c.href}>{c.label}</Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link className="drawer__toggle" href={item.href}>
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Recherche */}
      <AnimatePresence>
        {search && (
          <motion.div
            className="search-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Recherche"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button type="button" className="icon-btn search-overlay__close" onClick={() => setSearch(false)} aria-label="Fermer la recherche">
              <Close size={24} />
            </button>
            <motion.form initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1, duration: 0.45, ease }} onSubmit={submitSearch} role="search">
              <label htmlFor="global-search">Rechercher sur le portail</label>
              <input ref={searchInput} id="global-search" name="q" type="search" placeholder="Actualités, documents, projets…" autoComplete="off" />
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
