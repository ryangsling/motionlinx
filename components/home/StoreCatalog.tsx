"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { CATEGORIES, TOOLS, toolsForCategory, type Tool, type ToolCategory } from "@/lib/tools";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { TechLabel } from "@/components/ui/TechLabel";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { PurchaseDialog } from "@/components/store/PurchaseDialog";
import { useStore } from "@/components/store/StoreProvider";
import { parseCost } from "@/lib/store-utils";

const STATUS_STYLES: Record<string, string> = {
  Stable: "border-accent-green/30 text-accent-green",
  Beta: "border-accent-cyan/30 text-accent-cyan",
  WIP: "border-accent-orange/30 text-accent-orange",
  New: "border-accent-yellow/30 text-accent-yellow",
};

const HIGHLIGHT_STYLES: Record<string, string> = {
  amber: "bg-accent-orange/90 text-black",
  green: "bg-accent-green/90 text-black",
  cyan: "bg-accent-cyan/90 text-black",
  muted: "bg-ink-muted/90 text-white",
};

const CATEGORY_COLORS: Record<string, string> = {
  local: "bg-accent-cyan/20 text-accent-cyan border-accent-cyan/30",
  web: "bg-accent-green/20 text-accent-green border-accent-green/30",
  "ai-seo": "bg-accent-purple/20 text-accent-purple border-accent-purple/30",
  content: "bg-accent-orange/20 text-accent-orange border-accent-orange/30",
  marketing: "bg-accent-cyan/20 text-accent-cyan border-accent-cyan/30",
  video: "bg-rarity-5/20 text-rarity-5 border-rarity-5/30",
};

export function StoreCatalog() {
  const [activeCategory, setActiveCategory] = useState<ToolCategory["id"]>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [purchaseTarget, setPurchaseTarget] = useState<{ toolId: string; toolName: string; costCredits: number } | null>(null);

  const filtered = useMemo(() => {
    const byCat = toolsForCategory(activeCategory);
    if (!searchQuery.trim()) return byCat;
    const q = searchQuery.toLowerCase();
    return byCat.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q),
    );
  }, [activeCategory, searchQuery]);

  return (
    <section className="relative pb-14">
      <div className="relative overflow-hidden border border-white/10 bg-endfield-surface/80 px-6 py-8 backdrop-blur sm:px-8">
        <CornerBrackets className="text-accent-yellow/40" size={12} />

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <TechLabel tone="accent">// TOOL-CATALOG / FULL INVENTORY</TechLabel>
            <h2 className="mt-2 font-display text-[28px] uppercase leading-none tracking-wide text-ink-primary sm:text-[32px]">
              All Tools
            </h2>
          </div>
          <TechLabel tone="secondary">
            {filtered.length.toString().padStart(2, "0")} / {TOOLS.length.toString().padStart(2, "0")}
          </TechLabel>
        </div>

        {/* Search + filters */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          {/* Search bar */}
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" strokeWidth={1.5} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools..."
              className="h-9 w-full border border-white/10 bg-bg-base/60 pl-9 pr-3 font-mono text-[12px] text-ink-primary placeholder-ink-muted outline-none transition-colors focus:border-accent-yellow/50"
            />
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 border px-3 font-mono text-[10px] uppercase tracking-widest transition-colors",
                  activeCategory === cat.id
                    ? "border-accent-yellow/50 bg-accent-yellow/10 text-accent-yellow"
                    : "border-white/10 text-ink-muted hover:border-white/25 hover:text-ink-secondary",
                )}
              >
                {cat.id !== "all" && (
                  <span
                    className={cn(
                      "inline-block h-1.5 w-1.5 rounded-full",
                      CATEGORY_COLORS[cat.id]?.split(" ")[0] ?? "bg-white/20",
                    )}
                  />
                )}
                {cat.sublabel}
              </button>
            ))}
          </div>
        </div>

        {/* Tool grid */}
        <div key={`${activeCategory}-${searchQuery}`}>
          <ScrollReveal effect="fade" stagger={0.03} threshold={0.05}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((tool) => (
              <ToolCatalogCard
                key={tool.id}
                tool={tool}
                onPurchase={() => {
                  const cost = parseCost(tool);
                  if (cost !== null && cost > 0) {
                    setPurchaseTarget({ toolId: tool.id, toolName: tool.name, costCredits: cost });
                  }
                }}
              />
            ))}
          </div>
          </ScrollReveal>
        </div>

        {filtered.length === 0 && (
          <div className="flex min-h-[160px] items-center justify-center">
            <p className="font-mono text-[12px] text-ink-muted">
              No tools match your query. Try a different filter.
            </p>
          </div>
        )}
      </div>

      {purchaseTarget && (
        <PurchaseDialog
          open={!!purchaseTarget}
          onClose={() => setPurchaseTarget(null)}
          toolId={purchaseTarget.toolId}
          toolName={purchaseTarget.toolName}
          costCredits={purchaseTarget.costCredits}
        />
      )}
    </section>
  );
}

function ToolCatalogCard({ tool, onPurchase }: { tool: Tool; onPurchase?: () => void }) {
  const { purchasedTools } = useStore();
  const owned = purchasedTools.includes(tool.id);
  return (
    <motion.div
      whileHover={!owned ? { scale: 1.015, y: -1 } : undefined}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      onClick={() => { if (!owned && onPurchase) onPurchase(); }}
      className={cn(
        "relative flex h-[120px] items-center gap-4 overflow-hidden border px-4 transition-colors",
        owned
          ? "cursor-default border-accent-green/20 bg-accent-green/[0.03]"
          : "cursor-pointer border-white/10 bg-bg-header/80 hover:border-white/20",
      )}
    >
      {owned && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/30 backdrop-blur-[1px]">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent-green">
            UNLOCKED
          </span>
        </div>
      )}
      {/* Category color dot */}
      <span
        className={cn(
          "absolute left-0 top-0 bottom-0 w-[2px]",
          tool.category === "local" && "bg-accent-cyan",
          tool.category === "web" && "bg-accent-green",
          tool.category === "ai-seo" && "bg-accent-purple",
          tool.category === "content" && "bg-accent-orange",
          tool.category === "marketing" && "bg-accent-cyan",
          tool.category === "video" && "bg-rarity-5",
        )}
      />

      {/* Icon */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 bg-white/[0.04] text-ink-secondary">
        <ToolIcon iconKey={tool.iconKey} className="h-5 w-5" strokeWidth={1.4} />
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col justify-center min-w-0">
        <div className="flex items-center gap-2">
          <span className="truncate text-[13px] font-medium tracking-wide text-ink-primary">
            {tool.name}
          </span>
          {tool.highlight && (
            <span
              className={cn(
                "inline-flex h-[18px] shrink-0 items-center px-1.5 font-mono text-[8px] uppercase tracking-widest",
                HIGHLIGHT_STYLES[tool.highlight.tone],
              )}
            >
              {tool.highlight.label}
            </span>
          )}
        </div>
        <span className="mt-0.5 line-clamp-1 font-mono text-[10px] text-ink-secondary">
          {tool.description}
        </span>

        {/* Bottom row */}
        <div className="mt-1.5 flex items-center gap-3">
          <span
            className={cn(
              "inline-flex h-[18px] items-center border px-1.5 font-mono text-[8px] uppercase tracking-wider",
              STATUS_STYLES[tool.status],
            )}
          >
            {tool.status}
          </span>
          <span className="font-mono text-[10px] tabular-nums text-accent-yellow">
            {tool.cost}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
