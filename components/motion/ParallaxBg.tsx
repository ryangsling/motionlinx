"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerGsapPlugins } from "@/lib/gsap-register";

registerGsapPlugins();

interface ParallaxBgProps {
  children?: React.ReactNode;
  /** Speed factor: 0.5 = half scroll speed, 1 = normal, 1.5 = faster */
  speed?: number;
  className?: string;
}

export function ParallaxBg({
  children,
  speed = 0.5,
  className,
}: ParallaxBgProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 0 },
        {
          y: () => -(el.offsetHeight * (speed - 1)),
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, [el]);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div
      ref={ref}
      className={className}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
