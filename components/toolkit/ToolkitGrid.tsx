"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { StaggerChildren } from "@/components/motion/StaggerChildren";
import { ToolCard } from "./ToolCard";
import { ToolkitModal } from "./ToolkitModal";
import { TechLabel } from "@/components/ui/TechLabel";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { CautionRule } from "@/components/ui/CautionRule";
import {
  CATEGORIES,
  TOOLS,
  toolsForCategory,
  type Tool,
  type ToolCategory,
} from "@/lib/tools";
import { cn } from "@/lib/cn";

export function ToolkitGrid() {
  const [activeCategory, setActiveCategory] = useState<ToolCategory["id"]>("all");
  const [activeTool, setActiveTool] = useState<Tool | null>(null);
  const [query, setQuery] = useState("");

  const visibleTools = useMemo(() => {
    const inCategory = toolsForCategory(activeCategory);
    if (!query.trim()) return inCategory;
    const q = query.trim().toLowerCase();
    return inCategory.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q),
    );
  }, [activeCategory, query]);

  const activeCat = CATEGORIES.find((c) => c.id === activeCategory) ?? CATEGORIES[0];

  return (
    <>
      <div className="grid grid-cols-12 gap-6 px-6 py-8 lg:px-8">
        <aside className="col-span-12 md:col-span-3 xl:col-span-2">
          <div className="sticky top-4">
            <div className="relative overflow-hidden border border-white/10 bg-bg-header/95 backdrop-blur">
              <CornerBrackets className="text-accent-yellow/40" size={10} />

              <div className="border-b border-white/5 px-4 py-3">
                <TechLabel tone="accent">// CATALOG</TechLabel>
                <h2 className="mt-1 font-display text-[18px] uppercase leading-none tracking-wide text-ink-primary">
                  Toolkits
                </h2>
              </div>

              <ul className="flex flex-col py-2">
                {CATEGORIES.map((c) => {
                  const isActive = c.id === activeCategory;
                  const count = toolsForCategory(c.id).length;
                  return (
                    <li key={c.id} className="relative">
                      <button
                        type="button"
                        onClick={() => setActiveCategory(c.id)}
                        className={cn(
                          "relative flex w-full items-center justify-between px-4 py-3 text-left transition-colors",
                          isActive
                            ? "bg-white/[0.10] text-ink-primary"
                            : "text-ink-secondary hover:bg-white/[0.04] hover:text-ink-primary",
                        )}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="toolkit-cat-marker"
                            className="absolute inset-y-0 left-0 w-[3px] bg-accent-yellow shadow-[0_0_8px_rgba(245,230,10,0.6)]"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        ) : null}
                        <div className="flex flex-col leading-none">
                          <span className="text-[13px] font-medium tracking-wide">
                            {c.label}
                          </span>
                          <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-ink-muted">
                            {c.sublabel}
                          </span>
                        </div>
                        <span className="ml-2 font-mono text-[10px] tabular-nums text-ink-muted">
                          {count.toString().padStart(2, "0")}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-white/5 px-4 py-3">
                <TechLabel tone="secondary">// TOTAL</TechLabel>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-[22px] leading-none text-accent-yellow">
                    {TOOLS.length}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    modules
                  </span>
                </div>
              </div>
            </div>

            <CautionRule className="mt-4 px-1" label="// OPERATOR-SCOPED" />
          </div>
        </aside>

        <section className="col-span-12 md:col-span-9 xl:col-span-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <TechLabel tone="accent">
                // {activeCat.sublabel.replace("// ", "")} · INDEX 0042
              </TechLabel>
              <h2 className="mt-2 font-display text-[36px] uppercase leading-none tracking-wide text-ink-primary">
                {activeCat.label}
              </h2>
              <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-ink-secondary">
                Modular SEO instrumentation. Each tool runs in an isolated
                container; sessions are short-lived and scoped to your operator
                key.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  strokeWidth={1.75}
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter modules…"
                  className="h-9 w-56 border border-white/10 bg-bg-header/80 pl-9 pr-3 text-[13px] text-ink-primary placeholder:text-ink-muted/70 focus:border-accent-yellow focus:outline-none"
                />
              </div>
              <TechLabel tone="secondary">
                SHOWING {visibleTools.length.toString().padStart(2, "0")} /{" "}
                {toolsForCategory(activeCategory).length.toString().padStart(2, "0")}
              </TechLabel>
            </div>
          </div>

          {visibleTools.length === 0 ? (
            <EmptyState />
          ) : (
            <StaggerChildren
              key={activeCategory + query}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4"
            >
              {visibleTools.map((t) => (
                <ToolCard key={t.id} tool={t} onClick={() => setActiveTool(t)} />
              ))}
            </StaggerChildren>
          )}
        </section>
      </div>

      <ToolkitModal tool={activeTool} onClose={() => setActiveTool(null)} />
    </>
  );
}

function EmptyState() {
  return (
    <div className="relative flex h-64 flex-col items-center justify-center border border-white/10 bg-bg-header/40 text-center">
      <CornerBrackets className="text-accent-yellow/40" size={12} />
      <TechLabel tone="accent">// NO MATCH</TechLabel>
      <p className="mt-2 max-w-sm text-[13px] text-ink-secondary">
        No modules match the current filter. Clear the query or pick a different
        category.
      </p>
    </div>
  );
}
