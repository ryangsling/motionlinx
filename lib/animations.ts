import type { Variants, Transition } from "framer-motion";

export const easeOut: Transition = { duration: 0.28, ease: [0.16, 1, 0.3, 1] };
export const easeIn: Transition = { duration: 0.2, ease: [0.7, 0, 0.84, 0] };
export const snappySpring: Transition = { type: "spring", stiffness: 360, damping: 28 };
export const modalSpring: Transition = { type: "spring", stiffness: 280, damping: 26 };

export const pageTransition: Variants = {
  initial: (direction: number) => ({
    opacity: 0,
    x: direction * 32,
    scale: 0.98,
  }),
  animate: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: -direction * 32,
    scale: 0.98,
    transition: { duration: 0.2, ease: [0.7, 0, 0.84, 0] },
  }),
};

export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.08,
    },
  },
};

export const staggerItem: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] },
  },
};

export const headerSlide: Variants = {
  initial: { y: "-100%", opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
};

export const tabBeltSlide: Variants = {
  initial: { y: -24, opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: 0.1 },
  },
};

export const modalOverlay: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 0.78, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

export const modalPanel: Variants = {
  initial: { opacity: 0, scale: 0.92 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 280, damping: 26 },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.18, ease: [0.7, 0, 0.84, 0] },
  },
};
