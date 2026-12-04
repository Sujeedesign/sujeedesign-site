"use client";

import { MotionConfig } from "motion/react";

/**
 * Réglages Motion communs au site.
 * `reducedMotion="user"` coupe les animations de transform pour qui a coché
 * « réduire les animations » dans son système : on garde les fondus, on
 * supprime les déplacements.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
    >
      {children}
    </MotionConfig>
  );
}
