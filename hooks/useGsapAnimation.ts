"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { registerGsapPlugins } from "@/lib/gsap-register";

registerGsapPlugins();

interface UseGsapAnimationOptions {
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  scrollTrigger?: boolean;
  trigger?: string | Element;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  markers?: boolean;
  disabled?: boolean;
}

export function useGsapAnimation<T extends HTMLElement>(
  options: UseGsapAnimationOptions,
  deps: unknown[] = [],
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (options.disabled || !ref.current) return;

    const ctx = gsap.context(() => {
      const vars: gsap.TweenVars = { ...options.to };

      if (options.scrollTrigger) {
        vars.scrollTrigger = {
          trigger: options.trigger || ref.current,
          start: options.start || "top 85%",
          end: options.end || "top 20%",
          scrub: options.scrub ?? false,
          markers: options.markers ?? false,
        };
      }

      if (options.from) {
        gsap.from(ref.current, { ...options.from, ...vars });
      } else {
        gsap.to(ref.current, vars);
      }
    }, [ref]);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

export function useGsapTimeline<T extends HTMLElement>(
  buildTimeline: (tl: gsap.core.Timeline, el: T) => void,
  deps: unknown[] = [],
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      buildTimeline(tl, el);
    }, [ref]);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
