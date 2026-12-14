"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Close } from "./Icons";

export type GalleryPhoto = { id: number; title: string; caption: string | null; category: string; categoryLabel: string; src: string; credit: string | null };

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Galerie filtrable avec visionneuse plein écran (clavier, balayage
 * tactile, piège de focus). Utilisée sur l'accueil (variant « strip »)
 * et sur la page Galerie (variant « grid »).
 */
export function Gallery({ photos, categories, variant = "grid" }: { photos: GalleryPhoto[]; categories?: Record<string, string>; variant?: "grid" | "strip" }) {
  const [filter, setFilter] = useState<string>("tout");
  const [active, setActive] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const touchX = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const visible = useMemo(() => (filter === "tout" ? photos : photos.filter((p) => p.category === filter)), [photos, filter]);
  const current = active !== null ? visible[active] : null;

  const go = useCallback(
    (delta: number) => {
      if (active === null) return;
      setDirection(delta);
      setActive((active + delta + visible.length) % visible.length);
    },
    [active, visible.length],
  );

  const close = useCallback(() => {
    setActive(null);
    lastTrigger.current?.focus();
  }, []);

  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, go, close]);

  const used = categories ? Object.entries(categories).filter(([k]) => photos.some((p) => p.category === k)) : [];

  return (
    <>
      {categories && (
        <div className="filters" role="group" aria-label="Filtrer les photographies par thème">
          <button type="button" className="chip" aria-pressed={filter === "tout"} onClick={() => setFilter("tout")}>
            Toutes <span className="chip__count">{photos.length}</span>
          </button>
          {used.map(([key, lbl]) => (
            <button key={key} type="button" className="chip" aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {lbl} <span className="chip__count">{photos.filter((p) => p.category === key).length}</span>
            </button>
          ))}
        </div>
      )}

      <motion.div layout className={variant === "strip" ? "gallery-strip" : "gallery-grid"}>
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease }}
            >
              <button
                type="button"
                className="gallery-item"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setDirection(0);
                  setActive(i);
                }}
                aria-label={`Agrandir : ${p.title}`}
              >
                {variant === "strip" ? (
                  <Image src={p.src} alt={p.title} fill sizes="(max-width: 680px) 50vw, 25vw" />
                ) : (
                  <Image src={p.src} alt={p.title} width={800} height={i % 3 === 0 ? 1000 : 560} sizes="(max-width: 680px) 100vw, 33vw" style={{ height: "auto" }} />
                )}
                <span className="gallery-item__caption">
                  <small>{p.categoryLabel}</small>
                  {p.title}
                </span>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {current && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Visionneuse : ${current.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <div className="lightbox__top">
              <span>
                {(active ?? 0) + 1} / {visible.length}
              </span>
              <button ref={closeBtn} type="button" className="icon-btn" onClick={close} aria-label="Fermer la visionneuse">
                <Close size={24} />
              </button>
            </div>
            <div className="lightbox__stage">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  key={current.id}
                  className="lightbox__img"
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -60 }}
                  transition={{ duration: 0.45, ease }}
                >
                  <Image src={current.src} alt={current.title} fill sizes="100vw" />
                </motion.div>
              </AnimatePresence>
              {visible.length > 1 && (
                <>
                  <button type="button" className="carousel__btn lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Photographie précédente">
                    <ArrowLeft />
                  </button>
                  <button type="button" className="carousel__btn lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Photographie suivante">
                    <ArrowRight />
                  </button>
                </>
              )}
            </div>
            <div className="lightbox__caption">
              <h2>{current.title}</h2>
              <p>
                {current.caption}
                {current.credit ? ` Crédit : ${current.credit}.` : ""}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
