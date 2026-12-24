import type { Transition, Variants } from "motion/react";

/** Shared easing + durations. Section work stays in the 200-500ms range. */
export const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export const transitionFast: Transition = {
  duration: 0.22,
  ease: easeOutExpo,
};

export const transitionNormal: Transition = {
  duration: 0.3,
  ease: easeOutExpo,
};

export const revealTransition: Transition = {
  duration: 0.5,
  ease: easeOutExpo,
};

/** Fade up from a small offset. Used for scroll reveals. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

/** Hero entrance: slightly larger travel, used once on load. */
export const heroEnter: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const viewportOnce = { once: true, margin: "-80px 0px -80px 0px" } as const;
