import type { Transition } from 'motion/react';

/**
 * Shared physics-based spring presets so every moving element in the app
 * shares one consistent, interruptible physical feel.
 */

/** Quick, crisp response with minimal bounce — buttons, tabs, small toggles. */
export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 460,
  damping: 34,
  mass: 0.9,
};

/** Controlled, zero-overshoot settle — bottom sheets, popovers, drawers. */
export const SPRING_SHEET: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 38,
  mass: 1,
};

/** Calm editorial motion — chapter transitions and full-screen overlays. */
export const SPRING_CHAPTER: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 30,
  mass: 1,
};

/** Weighted tactile settle — stacked cards and physical layout shifts. */
export const SPRING_CARD: Transition = {
  type: 'spring',
  stiffness: 320,
  damping: 28,
  mass: 0.95,
};

/** Playful gentle bounce — reserved for the primary WhatsApp medallion CTA. */
export const SPRING_PLAYFUL: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 22,
  mass: 0.85,
};

/** Plain opacity fade — kept simple for backdrop dimming and reduced motion. */
export const FADE_QUICK: Transition = {
  duration: 0.2,
  ease: 'easeOut',
};
