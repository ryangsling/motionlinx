"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { PressableButton } from "@/components/ui/PressableButton";
import { TechLabel } from "@/components/ui/TechLabel";
import { DataStream } from "@/components/ui/DataStream";
import { GlitchText } from "@/components/motion/GlitchText";
import { PulseGrid } from "@/components/motion/PulseGrid";
import { registerGsapPlugins } from "@/lib/gsap-register";

registerGsapPlugins();

const STREAM_DATA = [
  { label: "TOOLS ONLINE", value: "47", trend: "up" as const },
  { label: "ACTIVE USERS", value: "1,284", trend: "up" as const },
  { label: "TASKS COMPLETED", value: "94,720", trend: "up" as const },
  { label: "AVG RESPONSE", value: "142ms", trend: "down" as const },
  { label: "UPTIME", value: "99.97%", trend: "stable" as const },
  { label: "QUEUE DEPTH", value: "3", trend: "down" as const },
  { label: "THROUGHPUT", value: "2.4Gbps", trend: "up" as const },
  { label: "NODES ACTIVE", value: "12/12", trend: "stable" as const },
];

export function StoreBanner() {
  const bgRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          backgroundPosition: "50% 50%, 80% 30%, 20% 80%",
          duration: 8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 24, skewX: -2 },
          { opacity: 1, y: 0, skewX: 0, duration: 1, ease: "power3.out", delay: 0.15 },
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative w-full overflow-hidden border-b border-white/5">
      {/* Animated background gradient mesh */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(245,230,10,0.12), transparent 55%), radial-gradient(ellipse at 80% 70%, rgba(95,185,212,0.08), transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(168,85,247,0.06), transparent 50%)",
          backgroundSize: "200% 200%",
          backgroundPosition: "30% 50%, 80% 70%, 20% 80%",
        }}
      />

      <PulseGrid cols={16} rows={8} dotClass="bg-accent-yellow/10" interval={4} />
      <div aria-hidden="true" className="absolute inset-0 z-0 opacity-40 scanlines" />

      {/* Top status bar */}
      <div className="absolute left-6 top-6 z-10 flex items-center gap-3">
        <span className="flex h-2 w-2 rounded-full bg-accent-green shadow-[0_0_8px_rgba(74,222,128,0.7)] animate-pulse-dot" />
        <TechLabel tone="accent">// ARSENAL-STORE / v2.4.1 / ALL NODES NOMINAL</TechLabel>
      </div>

      {/* Data stream running across the top */}
      <div className="absolute top-[68px] left-0 right-0 z-10 h-6 overflow-hidden border-y border-white/5 bg-bg-base/80">
        <DataStream data={STREAM_DATA} speed={28} className="h-full" />
      </div>

      <div className="relative z-10 grid min-h-[72vh] grid-cols-12 gap-6 px-4 pt-28 pb-16 sm:px-10">
        <div className="col-span-12 flex flex-col justify-end gap-5 lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-accent-yellow" />
            <TechLabel tone="accent">LIMITED-TIME DEPLOYMENT // Q3-2026</TechLabel>
            <span className="h-px w-10 bg-accent-yellow/40" />
          </div>

          <h1
            ref={headingRef}
            className="font-display text-[clamp(48px,10vw,128px)] leading-[0.88] tracking-tight"
          >
            <GlitchText as="span" className="block text-accent-yellow drop-shadow-[0_0_24px_rgba(245,230,10,0.3)]" intensity={2}>
              MOTION
            </GlitchText>
            <GlitchText as="span" className="block text-accent-yellow drop-shadow-[0_0_24px_rgba(245,230,10,0.3)]" intensity={1}>
              LINX
            </GlitchText>
          </h1>

          <div className="flex flex-wrap gap-4 font-mono text-[13px] text-ink-secondary">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
              v2.4.1
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-yellow" />
              47 TOOLS
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-orange" />
              3 SUITES
            </span>
          </div>

          <p className="max-w-xl text-[15px] leading-relaxed text-ink-secondary">
            SEO tooling, marketing campaigns, and video editing — one integrated
            arsenal. Deploy tools, track performance, and scale your digital
            presence from a single command terminal.
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            <PressableButton
              variant="clip"
              className="h-12 px-8 text-[13px] uppercase tracking-widest"
            >
              <span>ACCESS TERMINAL</span>
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 12 L12 4" /><path d="M6 4 L12 4 L12 10" />
              </svg>
            </PressableButton>

            <motion.button
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="inline-flex h-12 items-center gap-2 border border-white/15 bg-white/[0.04] px-6 text-[12px] uppercase tracking-widest text-ink-secondary transition-colors hover:border-white/25 hover:text-ink-primary"
            >
              VIEW CATALOG
            </motion.button>

            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-accent-green shadow-[0_0_8px_rgba(74,222,128,0.7)]" />
              <TechLabel tone="secondary">ALL 47 TOOLS AVAILABLE</TechLabel>
            </div>
          </div>
        </div>

        {/* Right decorative panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative col-span-12 hidden min-h-[380px] lg:col-span-5 lg:flex"
        >
          <div className="relative h-full w-full">
            <CornerBrackets className="text-accent-yellow/60" size={14} />
            <div
              className="absolute inset-3 overflow-hidden"
              style={{
                clipPath: "polygon(0 8%, 92% 0, 100% 60%, 96% 100%, 8% 100%, 0 90%)",
                background:
                  "radial-gradient(circle at 30% 40%, rgba(245,230,10,0.15), transparent 60%), radial-gradient(circle at 70% 70%, rgba(95,185,212,0.12), transparent 60%), linear-gradient(135deg, #1a1a1f 0%, #0a0a0c 100%)",
              }}
            >
              <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full opacity-80">
                <defs>
                  <linearGradient id="arsenal-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f5e60a" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#5fb9d4" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                <g stroke="url(#arsenal-grad)" strokeWidth="1.2" fill="none" opacity="0.8">
                  <rect x="80" y="80" width="240" height="240" rx="4" opacity="0.3" />
                  <rect x="110" y="110" width="180" height="180" rx="4" opacity="0.5" />
                  <circle cx="200" cy="200" r="100" opacity="0.25" />
                  <circle cx="200" cy="200" r="60" opacity="0.4" />
                  <circle cx="200" cy="200" r="25" opacity="0.6" />
                  <path d="M200 80 L200 320" opacity="0.2" />
                  <path d="M80 200 L320 200" opacity="0.2" />
                  {/* Hexagon grid pattern */}
                  <polygon points="200,60 240,80 240,120 200,140 160,120 160,80" opacity="0.3" />
                  <polygon points="200,260 240,280 240,320 200,340 160,320 160,280" opacity="0.3" />
                  <polygon points="60,200 80,240 120,240 140,200 120,160 80,160" opacity="0.3" />
                  <polygon points="260,200 280,240 320,240 340,200 320,160 280,160" opacity="0.3" />
                </g>
                <g fill="#f5e60a" opacity="0.7">
                  <circle cx="200" cy="200" r="4" />
                  <circle cx="160" cy="160" r="2" />
                  <circle cx="240" cy="160" r="2" />
                  <circle cx="160" cy="240" r="2" />
                  <circle cx="240" cy="240" r="2" />
                </g>
              </svg>
            </div>

            <div className="absolute right-3 top-3 flex flex-col items-end gap-2">
              <span className="flex h-6 items-center gap-1.5 bg-accent-yellow px-2 font-mono text-[10px] uppercase tracking-widest text-ink-dark">
                ONLINE
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom stripe with spec summary */}
      <div className="relative z-10 flex flex-wrap items-center gap-6 border-t border-white/5 bg-bg-header/60 px-4 py-3 backdrop-blur sm:px-10">
        {[
          { label: "SEO SUITE", value: "24 TOOLS", color: "bg-accent-cyan" },
          { label: "MARKETING SUITE", value: "13 TOOLS", color: "bg-accent-orange" },
          { label: "VIDEO STUDIO", value: "10 TOOLS", color: "bg-accent-purple" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <span className={`h-2 w-2 rounded-full ${item.color}`} />
            <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">{item.label}</span>
            <span className="font-mono text-[11px] tabular-nums text-ink-primary">{item.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
