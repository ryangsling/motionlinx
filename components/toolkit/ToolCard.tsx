"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ThumbsUp, Sparkles } from "lucide-react";
import { staggerItem } from "@/lib/animations";
import { TechLabel } from "@/components/ui/TechLabel";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { cn } from "@/lib/cn";
import type { Tool, ToolStatus } from "@/lib/tools";

const STATUS_TONE: Record<ToolStatus, string> = {
  Stable: "bg-accent-green/85 text-ink-dark",
  Beta: "bg-accent-orange text-ink-dark",
  New: "bg-accent-cyan text-ink-dark",
  WIP: "bg-white/15 text-ink-secondary border border-white/15",
};

const HIGHLIGHT_TONE = {
  amber: "bg-accent-orange text-ink-dark",
  green: "bg-accent-green/85 text-ink-dark",
  cyan: "bg-accent-cyan text-ink-dark",
  muted: "bg-white/15 text-ink-secondary border border-white/15",
} as const;

interface ToolCardProps {
  tool: Tool;
  onClick: () => void;
}

export function ToolCard({ tool, onClick }: ToolCardProps) {
  const isRecommended = !!tool.recommended;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      variants={staggerItem}
      whileHover={{ scale: 1.025 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className={cn(
        "group relative flex flex-col overflow-hidden bg-bg-header/95 text-left outline-none transition-shadow",
        "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]",
        "focus-visible:ring-2 focus-visible:ring-accent-yellow",
        isRecommended
          ? "ring-1 ring-accent-green/70 shadow-[0_0_28px_rgba(74,222,128,0.18)]"
          : "ring-1 ring-white/[0.06] hover:ring-white/15",
      )}
    >
      {/* Top-left badges: status + optional Rec flag */}
      <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5">
        <span
          className={cn(
            "flex h-5 items-center gap-1 px-2 font-mono text-[10px] uppercase tracking-widest",
            STATUS_TONE[tool.status],
          )}
        >
          {tool.status} · 1
        </span>
        {isRecommended ? (
          <span className="flex h-5 items-center gap-1 bg-accent-green/85 px-2 font-mono text-[10px] uppercase tracking-widest text-ink-dark">
            <Sparkles className="h-3 w-3" strokeWidth={2.2} />
            REC
          </span>
        ) : null}
      </div>

      {/* Top-right accent pill */}
      {tool.highlight ? (
        <span
          className={cn(
            "absolute right-3 top-3 z-20 flex h-5 items-center gap-1 px-2 font-mono text-[10px] uppercase tracking-widest",
            HIGHLIGHT_TONE[tool.highlight.tone],
          )}
        >
          {tool.highlight.tone === "amber" ? (
            <ThumbsUp className="h-3 w-3" strokeWidth={2.2} />
          ) : null}
          {tool.highlight.label}
        </span>
      ) : null}

      {/* Hero illustration area */}
      <div className="relative h-44 w-full overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.06 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 30% 35%, rgba(245,230,10,0.10), transparent 55%), radial-gradient(circle at 75% 75%, rgba(95,185,212,0.10), transparent 60%), linear-gradient(135deg, #1a1a1f 0%, #0a0a0c 100%)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={cn(
              "flex h-24 w-24 items-center justify-center rounded-sm border backdrop-blur",
              isRecommended
                ? "border-accent-green/40 bg-accent-green/5 text-accent-green"
                : "border-white/10 bg-white/[0.04] text-accent-yellow",
            )}
          >
            <ToolIcon iconKey={tool.iconKey} className="h-10 w-10" strokeWidth={1.4} />
          </div>
        </div>

        {/* Subtle grid overlay */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
          viewBox="0 0 200 200"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id={`grid-${tool.id}`}
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="0.5"
                fill="none"
              />
            </pattern>
          </defs>
          <rect width="200" height="200" fill={`url(#grid-${tool.id})`} />
        </svg>

        {/* Corner brackets */}
        <span className="absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-accent-yellow/40" />
        <span className="absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-accent-yellow/40" />
        <span className="absolute left-2 bottom-2 h-2.5 w-2.5 border-l border-b border-accent-yellow/40" />
        <span className="absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-accent-yellow/40" />
      </div>

      {/* Bottom name + open strip */}
      <div className="flex items-center justify-between gap-3 border-t border-white/5 bg-bg-base/80 px-4 py-3">
        <div className="min-w-0">
          <TechLabel tone="secondary">// {tool.category.toUpperCase()}</TechLabel>
          <div className="mt-0.5 truncate text-[14px] font-medium tracking-wide text-ink-primary">
            {tool.name}
          </div>
          <div className="mt-0.5 line-clamp-1 text-[11px] text-ink-secondary">
            {tool.description}
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="font-mono text-[11px] tracking-wide text-accent-yellow">
            {tool.cost}
          </span>
          <ArrowUpRight
            className="h-4 w-4 text-ink-secondary transition-colors group-hover:text-accent-yellow"
            strokeWidth={2}
          />
        </div>
      </div>

      {/* Bottom accent bar — green for recommended, yellow otherwise */}
      <div
        className={cn(
          "h-1 w-full",
          isRecommended ? "bg-accent-green" : "bg-accent-yellow/70",
        )}
      />
    </motion.button>
  );
}
