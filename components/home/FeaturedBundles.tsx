"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { TechLabel } from "@/components/ui/TechLabel";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/StaggerChildren";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

interface Bundle {
  id: string;
  name: string;
  tagline: string;
  toolCount: number;
  price: string;
  accent: "cyan" | "orange" | "purple" | "yellow";
  rarity: "4" | "5" | "6" | "special";
  icon: React.ReactNode;
}

const ACCENT_TEXT = {
  cyan: "text-accent-cyan",
  orange: "text-accent-orange",
  purple: "text-accent-purple",
  yellow: "text-accent-yellow",
};

const ACCENT_GLOW = {
  cyan: "rgba(95,185,212,0.2)",
  orange: "rgba(255,154,60,0.2)",
  purple: "rgba(168,85,247,0.2)",
  yellow: "rgba(245,230,10,0.2)",
};

const ACCENT_BORDER = {
  cyan: "border-accent-cyan/30 hover:border-accent-cyan/60",
  orange: "border-accent-orange/30 hover:border-accent-orange/60",
  purple: "border-accent-purple/30 hover:border-accent-purple/60",
  yellow: "border-accent-yellow/30 hover:border-accent-yellow/60",
};

const RARITY_STRIPE = {
  "4": "bg-rarity-4",
  "5": "bg-rarity-5",
  "6": "bg-rarity-6",
  special: "bg-rarity-special",
};

const BUNDLES: Bundle[] = [
  {
    id: "seo-suite",
    name: "SEO Suite",
    tagline: "Keyword research, audits, schema, rankings — full-spectrum search tooling.",
    toolCount: 24,
    price: "FREE",
    accent: "cyan",
    rarity: "4",
    icon: (
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="14" cy="14" r="8" />
        <path d="M20 20 L28 28" />
      </svg>
    ),
  },
  {
    id: "marketing-suite",
    name: "Marketing Suite",
    tagline: "Social scheduling, email campaigns, analytics — deploy and measure.",
    toolCount: 13,
    price: "FREE",
    accent: "orange",
    rarity: "5",
    icon: (
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="8" width="24" height="18" rx="2" />
        <path d="M4 14 L16 20 L28 14" />
      </svg>
    ),
  },
  {
    id: "video-suite",
    name: "Video Studio",
    tagline: "Browser-based editor, templates, exports, screen recording.",
    toolCount: 10,
    price: "FREE",
    accent: "purple",
    rarity: "5",
    icon: (
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="8" width="16" height="16" rx="2" />
        <polygon points="22,12 30,16 22,20" />
      </svg>
    ),
  },
  {
    id: "full-arsenal",
    name: "Full Arsenal",
    tagline: "Everything unlocked. All suites, all tools, all future updates.",
    toolCount: 47,
    price: "24.99 CR / MO",
    accent: "yellow",
    rarity: "special",
    icon: (
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 4 L20 12 L28 12 L22 18 L24 26 L16 22 L8 26 L10 18 L4 12 L12 12 Z" />
      </svg>
    ),
  },
];

export function FeaturedBundles() {
  return (
    <section className="relative py-14">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <TechLabel tone="accent">// FEATURED-BUNDLES / DEPLOYMENT PACKS</TechLabel>
          <h2 className="mt-2 font-display text-[30px] uppercase leading-none tracking-wide text-ink-primary sm:text-[36px]">
            Tool Suites
          </h2>
          <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-ink-secondary">
            Deploy a full suite or unlock the entire arsenal. All tools are
            available individually inside each suite.
          </p>
        </div>
        <TechLabel tone="secondary">SHOWING {BUNDLES.length} / {BUNDLES.length}</TechLabel>
      </div>

      <ScrollReveal effect="slide-up" stagger={0.08}>
        <StaggerChildren className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {BUNDLES.map((bundle) => (
          <BundleCard key={bundle.id} bundle={bundle} />
        ))}
      </StaggerChildren>
      </ScrollReveal>
    </section>
  );
}

function BundleCard({ bundle }: { bundle: Bundle }) {
  const accent = bundle.accent;

  return (
    <StaggerItem>
      <motion.div
        whileHover={{ scale: 1.02, y: -3 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className={cn(
          "relative flex h-full cursor-pointer flex-col overflow-hidden border bg-endfield-surface transition-colors duration-200",
          ACCENT_BORDER[accent],
        )}
      >
        <CornerBrackets
          className={ACCENT_TEXT[accent]}
          size={10}
          strokeWidth={0.9}
        />

        {/* Rarity stripe */}
        <div className={cn("absolute top-0 left-0 right-0 h-[2px]", RARITY_STRIPE[bundle.rarity])} />

        {/* Header */}
        <div className="relative z-10 flex items-start justify-between px-4 pt-4">
          <div className={cn("flex h-10 w-10 items-center justify-center border", ACCENT_TEXT[accent])}
            style={{ borderColor: "rgba(255,255,255,0.1)" }}
          >
            {bundle.icon}
          </div>
          <span className="flex h-5 items-center bg-white/[0.08] px-2 font-mono text-[9px] uppercase tracking-widest text-ink-muted">
            {bundle.rarity === "special" ? "★ PREMIUM" : `${bundle.toolCount} TOOLS`}
          </span>
        </div>

        {/* Body */}
        <div className="relative z-10 flex flex-1 flex-col px-4 pt-4 pb-3">
          <h3 className={cn("font-display text-[24px] uppercase leading-none tracking-tight", ACCENT_TEXT[accent])}>
            {bundle.name}
          </h3>
          <p className="mt-2 text-[13px] leading-relaxed text-ink-secondary">
            {bundle.tagline}
          </p>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/5 bg-bg-base/60 px-4 py-3">
          <span className={cn("font-mono text-[12px] tabular-nums", ACCENT_TEXT[accent])}>
            {bundle.price}
          </span>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className={cn(
              "inline-flex h-7 items-center border px-3 font-mono text-[10px] uppercase tracking-widest transition-colors",
              ACCENT_TEXT[accent],
              "border-current hover:bg-white/10",
            )}
          >
            DEPLOY
          </motion.button>
        </div>

        {/* Background glow */}
        <div
          aria-hidden="true"
          className="absolute -inset-0 -z-0"
          style={{
            background: `radial-gradient(circle at 50% 30%, ${ACCENT_GLOW[accent]}, transparent 70%)`,
          }}
        />
      </motion.div>
    </StaggerItem>
  );
}
