"use client";

import { useRef, useCallback } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/cn";

interface GlitchTextProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "span" | "div";
  className?: string;
  /** Intensity of the glitch: 1-3 */
  intensity?: 1 | 2 | 3;
}

export function GlitchText({
  children,
  as: Tag = "span",
  className,
  intensity = 1,
}: GlitchTextProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleEnter = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(el, { clearProps: "all" });
        },
      });

      const skew = intensity * 1.5;
      const dist = intensity * 3;

      tl.to(el, {
        skewX: skew,
        x: dist,
        duration: 0.06,
        ease: "none",
      })
        .to(el, {
          skewX: -skew,
          x: -dist,
          duration: 0.04,
          ease: "none",
        })
        .to(el, {
          skewX: skew * 0.5,
          x: dist * 0.5,
          duration: 0.03,
          ease: "none",
        })
        .to(el, {
          skewX: 0,
          x: 0,
          duration: 0.05,
          ease: "power2.out",
        });
    }, [el]);

    return () => ctx.revert();
  }, [intensity]);

  return (
    <Tag
      ref={ref}
      onMouseEnter={handleEnter}
      className={cn("inline-block cursor-pointer", className)}
    >
      {children}
    </Tag>
  );
}
