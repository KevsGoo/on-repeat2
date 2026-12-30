"use client";

import type { Variants } from "framer-motion";

/**
 * On Repeat — motion tokens
 *
 * The public brand moves like a printed edition being registered:
 * short fades, quiet rises, no bounce, no constant decoration.
 *
 * - Entering / exiting: strong ease-out (fast first, settles softly).
 * - Hover / press: short, hardware-friendly transform + colour transitions.
 * - Reveals: one per element, once, below the fold only.
 * - Modals / sheets: up to 300ms; page changes stay under 250ms.
 *
 * CSS mirrors these values in `src/app/globals.css` under
 * `--motion-*`; keep the two in sync.
 */

export const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.77, 0, 0.175, 1];
export const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];

export const DURATION = {
  instant: 0.12,
  micro: 0.16,
  fast: 0.2,
  base: 0.28,
  modal: 0.3,
  reveal: 0.52,
  heroCrossfade: 0.7,
  page: 0.22,
  fade: 0.52,
  rise: 0.6,
  hero: 0.7,
} as const;

export const RISE = 18;
export const RISE_SM = 12;

export const VIEWPORT_ONCE = { once: true, margin: "0px 0px -8% 0px" } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: RISE },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.reveal, ease: EASE_OUT },
  },
};

export const fadeUpSm: Variants = {
  hidden: { opacity: 0, y: RISE_SM },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.fast, ease: EASE_OUT },
  },
};

export const fadeOnly: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION.fast, ease: EASE_OUT },
  },
};

export const staggerParent: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.03 },
  },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: RISE_SM },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.fast, ease: EASE_OUT },
  },
};

export const riseTransition = (delay = 0) =>
  ({ duration: DURATION.rise, delay, ease: EASE_OUT }) as const;

export const fadeTransition = (delay = 0) =>
  ({ duration: DURATION.fade, delay, ease: EASE_OUT }) as const;
