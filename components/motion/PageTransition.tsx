"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { findTab, tabIndex } from "@/lib/tabs";
import { pageTransition } from "@/lib/animations";

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement>(null);
  const prevIndexRef = useRef<number>(tabIndex(findTab(pathname).id));
  const directionRef = useRef<number>(1);

  useEffect(() => {
    const nextIdx = tabIndex(findTab(pathname).id);
    const prev = prevIndexRef.current;
    if (nextIdx === prev) {
      directionRef.current = 1;
    } else if (Math.abs(nextIdx - prev) === 5) {
      directionRef.current = nextIdx > prev ? -1 : 1;
    } else {
      directionRef.current = nextIdx > prev ? 1 : -1;
    }
    prevIndexRef.current = nextIdx;
  }, [pathname]);

  // GSAP scan-line curtain on mount
  useEffect(() => {
    const el = curtainRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { x: "-100%" },
        {
          x: "100%",
          duration: 0.6,
          ease: "power2.inOut",
          delay: 0.05,
        },
      );
      gsap.to(el, {
        opacity: 0,
        duration: 0.01,
        delay: 0.65,
      });
    }, [el]);

    return () => ctx.revert();
  }, [pathname]);

  return (
    <AnimatePresence mode="popLayout" initial={false} custom={directionRef.current}>
      <motion.div
        key={pathname}
        custom={directionRef.current}
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        className="relative flex-1"
      >
        {/* GSAP scan-line curtain */}
        <div
          ref={curtainRef}
          className="pointer-events-none absolute inset-0 z-50 bg-accent-yellow/10"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
        />
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
