"use client";

import type { Variants } from "framer-motion";

/**
 * On Repeat — Motion language
 * Derivado de los MDs Cassette + Savee, sin tocar concepto/imágenes/textos.
 *
 * Principios (solo movimiento):
 * - Cassette: plano, sin rebotes, sin glows, sin blur animado, sin springs.
 *   Cortes duros, fades planos, geometría pill intacta.
 * - Savee: galería silenciosa. El vacío separa (64-80px), reveals una sola vez,
 *   subidas cortas (20-24px), stagger leve, nada de ruido visual.
 *
 * Lo que NO se cambia aquí: colores, imágenes, textos, layout, fondos.
 */

export const EASE_FLAT = [0.23, 1, 0.32, 1] as const;
export const EASE_GALLERY = "easeOut" as const;

export const DURATION = {
  fade: 0.6,
  rise: 0.8,
  page: 0.35,
  heroCrossfade: 1.2,
  micro: 0.2,
} as const;

export const RISE = 24;
export const RISE_SM = 20;

export const VIEWPORT_ONCE = { once: true, margin: "-100px" } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: RISE },
  visible: { opacity: 1, y: 0 },
};

export const fadeUpSm: Variants = {
  hidden: { opacity: 0, y: RISE_SM },
  visible: { opacity: 1, y: 0 },
};

export const fadeOnly: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const staggerParent: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: RISE },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.fade, ease: EASE_GALLERY },
  },
};

export const riseTransition = (delay = 0) =>
  ({ duration: DURATION.rise, delay, ease: EASE_GALLERY }) as const;

export const fadeTransition = (delay = 0) =>
  ({ duration: DURATION.fade, delay, ease: EASE_GALLERY }) as const;
