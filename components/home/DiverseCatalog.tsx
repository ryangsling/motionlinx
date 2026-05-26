"use client";

import { motion } from "framer-motion";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/StaggerChildren";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { TechLabel } from "@/components/ui/TechLabel";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import type { ToolIconKey } from "@/lib/tools";

interface CatalogItem {
  id: string;
  name: string;
  description: string;
  iconKey: ToolIconKey;
  /** Right-side decorative chip (e.g. "× 10", "v2.1"). Non-functional. */
  badge: string;
  /** Bottom-right currency-style metric — also decorative. */
  metric?: string;
  /** Top-right pill: "Once Only" / "Stock ∞" etc. */
  status: string;
  /** Accent hue: yellow (default), cyan, orange. */
  tone?: "yellow" | "cyan" | "orange" | "green";
}

const ITEMS: CatalogItem[] = [
  {
    id: "keyword-research",
    name: "Keyword Research",
    description: "Intent-tagged opportunity discovery, geo-targeted.",
    iconKey: "search",
    badge: "× 10",
    metric: "1980",
    status: "Always-on",
    tone: "yellow",
  },
  {
    id: "schema-generator",
    name: "Schema Generator",
    description: "Generate and validate JSON-LD schema at scale.",
    iconKey: "file-json",
    badge: "× 10",
    metric: "1980",
    status: "Always-on",
    tone: "cyan",
  },
  {
    id: "technical-audit",
    name: "Technical Audit",
    description: "Crawl, render, and index diagnostics with severity scoring.",
    iconKey: "shield-alert",
    badge: "× 10",
    metric: "1980",
    status: "Always-on",
    tone: "orange",
  },
  {
    id: "bulk-index",
    name: "Bulk Index Checker",
    description: "Verify indexation across thousands of URLs.",
    iconKey: "list-checks",
    badge: "× 10",
    status: "In stock",
    tone: "yellow",
  },
  {
    id: "site-tree",
    name: "Site Tree Generator",
    description: "Render an interactive site architecture map.",
    iconKey: "git-branch",
    badge: "× 10",
    status: "In stock",
    tone: "cyan",
  },
  {
    id: "ai-keyword",
    name: "AI Keyword Data",
    description: "AI-search volume, intent, and trend forecasting.",
    iconKey: "bar-chart",
    badge: "× 5",
    status: "In stock",
    tone: "orange",
  },
  {
    id: "backlink",
    name: "Backlink Analyzer",
    description: "Referring-domain quality scoring and toxicity flags.",
    iconKey: "link-2",
    badge: "× 5",
    status: "Stock 1",
    tone: "green",
  },
  {
    id: "content-brief",
    name: "Content Brief",
    description: "AI-augmented topical briefs grounded in real SERPs.",
    iconKey: "pen-tool",
    badge: "× 5",
    status: "Stock 1",
    tone: "yellow",
  },
];

const TONE_TEXT = {
  yellow: "text-accent-yellow",
  cyan: "text-accent-cyan",
  orange: "text-accent-orange",
  green: "text-accent-green",
} as const;

const TONE_GLOW = {
  yellow: "rgba(245,230,10,0.18)",
  cyan: "rgba(95,185,212,0.18)",
  orange: "rgba(255,154,60,0.18)",
  green: "rgba(74,222,128,0.18)",
} as const;

export function DiverseCatalog() {
  return (
    <section className="relative pb-14">
      <div className="relative overflow-hidden border border-white/10 bg-bg-panel/60 px-6 py-8 backdrop-blur sm:px-8">
        <CornerBrackets className="text-accent-yellow/40" size={14} />

        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <TechLabel tone="accent">// CATALOG · ALWAYS-ON</TechLabel>
            <h2 className="mt-2 font-display text-[28px] uppercase leading-none tracking-wide text-ink-primary sm:text-[34px]">
              Diverse catalog of SEO tools
            </h2>
            <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-ink-secondary">
              A reference list of the modules we ship across the toolkit.
              Names, scope, and current availability — no click-through, no
              checkout. Pricing and access live inside the gated SEO Toolkit
              tab.
            </p>
          </div>
          <TechLabel tone="secondary">
            SHOWING {ITEMS.length.toString().padStart(2, "0")} / {ITEMS.length.toString().padStart(2, "0")}
          </TechLabel>
        </div>

        <StaggerChildren className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {ITEMS.map((item) => (
            <CatalogCard key={item.id} item={item} />
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

function CatalogCard({ item }: { item: CatalogItem }) {
  const tone = item.tone ?? "yellow";

  return (
    <StaggerItem>
      <motion.div
        whileHover={{ scale: 1.015 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="relative flex h-44 select-none flex-col overflow-hidden border border-white/10 bg-bg-header/95 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]"
        aria-label={`${item.name} — ${item.description}`}
      >
        {/* Background gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-0"
          style={{
            background: `radial-gradient(circle at 25% 30%, ${TONE_GLOW[tone]}, transparent 60%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.04), transparent 60%), linear-gradient(135deg, #15151a 0%, #0a0a0c 100%)`,
          }}
        />

        {/* Top-left UP↘ — decorative, matches the screenshot's chunky "UP↘" marker. */}
        <div className="relative z-10 flex items-start justify-between px-4 pt-3">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-display text-[18px] leading-none tracking-tight ${TONE_TEXT[tone]} drop-shadow-[0_0_8px_rgba(245,230,10,0.25)]`}
            >
              UP
            </span>
            <span
              className={`font-display text-[14px] leading-none ${TONE_TEXT[tone]}`}
              aria-hidden="true"
            >
              ↘
            </span>
            <span className="ml-2 font-mono text-[9px] uppercase tracking-widest text-ink-muted">
              // {item.id.toUpperCase().replace(/-/g, "·")}
            </span>
          </div>
          <span className="flex h-5 items-center bg-accent-yellow/90 px-2 font-mono text-[10px] uppercase tracking-widest text-ink-dark">
            {item.status}
          </span>
        </div>

        {/* Body: icon left, big badge right */}
        <div className="relative z-10 flex flex-1 items-center justify-between gap-4 px-5">
          <div
            className={`flex h-16 w-16 shrink-0 items-center justify-center border border-white/10 bg-white/[0.04] ${TONE_TEXT[tone]}`}
          >
            <ToolIcon iconKey={item.iconKey} className="h-8 w-8" strokeWidth={1.4} />
          </div>
          <div className="flex items-baseline gap-2 font-display leading-none text-white/85">
            <span className="text-[40px]">?</span>
            <span className="text-[18px] font-mono text-ink-muted">{item.badge}</span>
          </div>
        </div>

        {/* Bottom strip: name + description, optional metric chip on the right */}
        <div className="relative z-10 flex items-end justify-between gap-3 border-t border-white/5 bg-bg-base/80 px-4 py-2.5">
          <div className="min-w-0">
            <div className="truncate text-[13px] font-medium tracking-wide text-ink-primary">
              {item.name}
            </div>
            <div className="mt-0.5 line-clamp-1 font-mono text-[10px] text-ink-secondary">
              {item.description}
            </div>
          </div>
          {item.metric ? (
            <span
              className={`flex items-center gap-1 font-mono text-[11px] tabular-nums ${TONE_TEXT[tone]}`}
            >
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rotate-45 border border-current"
              />
              {item.metric}
            </span>
          ) : null}
        </div>
      </motion.div>
    </StaggerItem>
  );
}
