"use client";

import { motion } from "framer-motion";
import { Children, type ReactNode } from "react";

/** Apparition échelonnée des éléments d'un en-tête de page. */
export function HeroText({ children }: { children: ReactNode }) {
  return (
    <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}>
      {Children.toArray(children).map((child, i) => (
        <motion.div key={i} variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
