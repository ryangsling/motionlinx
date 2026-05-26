"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/cn";

interface PulseGridProps {
  /** Grid dimensions */
  cols?: number;
  rows?: number;
  className?: string;
  /** Dot color class */
  dotClass?: string;
  /** Pulse interval in seconds */
  interval?: number;
}

export function PulseGrid({
  cols = 12,
  rows = 6,
  className,
  dotClass = "bg-accent-yellow/20",
  interval = 3,
}: PulseGridProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const dots = el.querySelectorAll<HTMLSpanElement>(".pulse-dot");
    if (!dots.length) return;

    const ctx = gsap.context(() => {
      dots.forEach((dot, i) => {
        gsap.to(dot, {
          opacity: 0.6,
          scale: 1.3,
          duration: 0.4,
          repeat: -1,
          yoyo: true,
          repeatDelay: Math.random() * interval,
          delay: (i / dots.length) * interval,
          ease: "sine.inOut",
          stagger: {
            each: 0.05,
            grid: "auto",
            from: "random",
          },
        });
      });
    }, [el]);

    return () => ctx.revert();
  }, [cols, rows, interval]);

  return (
    <div
      ref={ref}
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      <div
        className="grid h-full w-full"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
        }}
      >
        {Array.from({ length: cols * rows }).map((_, i) => (
          <span
            key={i}
            className={cn("pulse-dot mx-auto my-auto h-1 w-1 rounded-full opacity-0", dotClass)}
          />
        ))}
      </div>
    </div>
  );
}
