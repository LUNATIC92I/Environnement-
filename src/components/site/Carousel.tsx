"use client";

import { motion, useScroll } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "./Icons";

/** Carrousel horizontal accessible (défilement natif, boutons, progression). */
export function Carousel({ children, label, head }: { children: ReactNode; label: string; head?: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const { scrollXProgress } = useScroll({ container: track });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scroll = (dir: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const controls = (
    <div className="carousel__controls">
      <button type="button" className="carousel__btn" onClick={() => scroll(-1)} disabled={edges.start} aria-label="Éléments précédents">
        <ArrowLeft />
      </button>
      <button type="button" className="carousel__btn" onClick={() => scroll(1)} disabled={edges.end} aria-label="Éléments suivants">
        <ArrowRight />
      </button>
    </div>
  );

  return (
    <div className="carousel">
      {head && (
        <div className="section__head">
          {head}
          {controls}
        </div>
      )}
      <div ref={track} className="carousel__track" role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="carousel__progress" aria-hidden="true">
        <motion.span style={{ scaleX: scrollXProgress }} />
      </div>
      {!head && <div style={{ marginTop: "1.25rem" }}>{controls}</div>}
    </div>
  );
}
