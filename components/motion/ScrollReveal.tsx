"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerGsapPlugins } from "@/lib/gsap-register";

registerGsapPlugins();

type RevealEffect = "fade" | "slide-up" | "slide-left" | "scale" | "clip";

interface ScrollRevealProps {
  children: React.ReactNode;
  effect?: RevealEffect;
  duration?: number;
  delay?: number;
  stagger?: number;
  threshold?: number;
  className?: string;
  /** Re-trigger on every scroll (default: once) */
  once?: boolean;
}

const EFFECT_VARS: Record<RevealEffect, gsap.TweenVars> = {
  fade: { opacity: 0 },
  "slide-up": { opacity: 0, y: 32 },
  "slide-left": { opacity: 0, x: 32 },
  scale: { opacity: 0, scale: 0.9 },
  clip: { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" },
};

export function ScrollReveal({
  children,
  effect = "slide-up",
  duration = 0.6,
  delay = 0,
  stagger = 0,
  threshold = 0.2,
  once = true,
  className,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const targets = stagger ? el.children : el;
    const fromVars = EFFECT_VARS[effect];

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: `top-=${200 * threshold} bottom`,
          toggleActions: once ? "play none none none" : "play none none reset",
        },
      });

      tl.from(targets, {
        ...fromVars,
        duration,
        delay,
        stagger: stagger || undefined,
        ease: "power3.out",
      });

      if (effect === "clip") {
        tl.to(targets, { clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)", duration: 0.01 }, 0);
      }
    }, [el]);

    return () => ctx.revert();
  }, [effect, duration, delay, stagger, threshold, once]);

  return <div ref={containerRef} className={className}>{children}</div>;
}
