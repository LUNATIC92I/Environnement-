"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "./Icons";

export type HeroSlide = { src: string; title: string; caption: string };

const ease = [0.22, 1, 0.36, 1] as const;
const DURATION = 8000;

/**
 * Section héroïque de l'accueil : diaporama en fondu enchaîné avec léger
 * zoom (effet Ken Burns), parallaxe au défilement et apparition
 * progressive du titre ligne par ligne.
 */
export function Hero({ title, text, slides }: { title: string; text: string; slides: HeroSlide[] }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  useEffect(() => {
    if (paused || reduce || slides.length < 2) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => clearTimeout(t);
  }, [index, paused, reduce, slides.length]);

  // Découpe du titre en lignes à chaque virgule pour l'animation.
  const lines = title.split(/(?<=,)\s+/);
  const slide = slides[index];

  return (
    <section ref={ref} className="hero" aria-label="Présentation du ministère">
      <motion.div className="hero__media" style={{ y: reduce ? 0 : y }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.src}
            className="hero__slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          >
            <motion.div
              style={{ position: "absolute", inset: 0 }}
              initial={{ scale: reduce ? 1 : 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: DURATION / 1000 + 2, ease: "linear" }}
            >
              <Image src={slide.src} alt="" fill priority={index === 0} sizes="100vw" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div className="hero__shade" />

      <motion.div className="container hero__content" style={{ y: reduce ? 0 : contentY, opacity }}>
        <motion.span className="eyebrow eyebrow--light" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }}>
          Ministère de l&apos;Environnement, de la Pêche et du Développement Durable
        </motion.span>
        <h1 className="display hero__title">
          {lines.map((line, i) => (
            <span className="line" key={i}>
              <motion.span initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.35 + i * 0.14, ease }}>
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="hero__text" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.9, ease }}>
          {text}
        </motion.p>
        <motion.div className="hero__actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.05, ease }}>
          <Link href="/ministere" className="btn btn--light">
            Découvrir le ministère <ArrowRight className="btn__arrow" />
          </Link>
          <Link href="/projets" className="btn btn--ghost">
            Nos actions <ArrowRight className="btn__arrow" />
          </Link>
        </motion.div>

        <motion.div className="hero__footer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.4 }}>
          <AnimatePresence mode="wait">
            <motion.p key={slide.src} className="hero__caption" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.5 }}>
              <strong>{slide.title}</strong>
              {slide.caption}
            </motion.p>
          </AnimatePresence>
          {slides.length > 1 && (
            <div className="hero__dots" role="group" aria-label="Choisir une photographie">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  className="hero__dot"
                  aria-label={`Photographie ${i + 1} : ${s.title}`}
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                  onFocus={() => setPaused(true)}
                  onBlur={() => setPaused(false)}
                >
                  <motion.span
                    key={i === index ? `active-${index}` : "idle"}
                    initial={{ scaleX: i < index ? 1 : 0 }}
                    animate={{ scaleX: i === index ? 1 : i < index ? 1 : 0 }}
                    transition={{ duration: i === index && !reduce && !paused ? DURATION / 1000 : 0.3, ease: "linear" }}
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
