"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Effet de profondeur léger : le contenu (généralement une image de fond)
 * se déplace plus lentement que la page. Désactivé en mouvement réduit.
 */
export function Parallax({ children, className, strength = 12 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <div ref={ref} className={className} style={{ overflow: "hidden", position: "absolute", inset: 0 }}>
      <motion.div style={{ position: "absolute", inset: `-${strength}% 0`, y: reduce ? 0 : y }}>{children}</motion.div>
    </div>
  );
}
