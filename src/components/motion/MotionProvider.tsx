"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Respecte la préférence système « réduire les animations ». */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
