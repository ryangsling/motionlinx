"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useEffect, useMemo } from "react";
import { TABS, findTab, tabIndex } from "@/lib/tabs";
import { TabIcon } from "@/components/ui/TabIcon";
import { cn } from "@/lib/cn";

export function TabBelt() {
  const pathname = usePathname();
  const router = useRouter();
  const activeTab = useMemo(() => findTab(pathname), [pathname]);
  const activeIndex = tabIndex(activeTab.id);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      // Don't capture if any modifier is held — that's reserved for browser/native shortcuts.
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;

      if (e.key === "q" || e.key === "Q") {
        e.preventDefault();
        const next = (activeIndex - 1 + TABS.length) % TABS.length;
        router.push(TABS[next].href);
      } else if (e.key === "e" || e.key === "E") {
        e.preventDefault();
        const next = (activeIndex + 1) % TABS.length;
        router.push(TABS[next].href);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, router]);

  return (
    <div className="relative flex h-14 w-full items-center gap-3 border-b border-white/5 bg-bg-header/95 px-6 backdrop-blur">
      <button
        type="button"
        aria-label="Search"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ink-secondary transition-colors hover:border-white/20 hover:text-ink-primary"
      >
        <Search className="h-4 w-4" strokeWidth={1.75} />
      </button>

      <div className="h-6 w-px bg-white/10" />

      <div className="overflow-x-auto scrollbar-none snap-x snap-mandatory -mx-6 px-6">
      <nav className="flex items-center gap-2">
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              prefetch
              className={cn(
                "group relative flex h-11 shrink-0 items-center gap-2.5 rounded-full border px-4 transition-colors duration-200 snap-start",
                isActive
                  ? "border-white/20 bg-white/[0.14] text-ink-primary shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]"
                  : "border-white/10 bg-white/[0.04] text-ink-secondary hover:border-white/20 hover:bg-white/[0.08] hover:text-ink-primary",
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="tab-active-glow"
                  className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-white/0 via-white/[0.06] to-white/0"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              ) : null}

              <motion.span
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.18 }}
                className="relative z-10 flex h-6 w-6 items-center justify-center"
              >
                <TabIcon iconKey={tab.iconKey} className="h-4 w-4" />
              </motion.span>

              <span className="relative z-10 flex flex-col leading-none">
                <span className="text-[13px] font-medium tracking-wide">
                  {tab.label}
                </span>
                {tab.sublabel ? (
                  <span className="mt-0.5 font-mono text-[9px] uppercase tracking-widest text-ink-muted">
                    {tab.sublabel}
                  </span>
                ) : null}
              </span>

              {tab.hasNew ? (
                <span
                  aria-label="new"
                  className="absolute -top-1 -right-1 h-2.5 w-2.5 rotate-45 bg-accent-orange shadow-[0_0_6px_rgba(255,154,60,0.7)]"
                />
              ) : null}

              {isActive ? (
                <motion.span
                  layoutId="tab-active-underline"
                  className="absolute bottom-[-1px] left-4 right-4 h-px bg-accent-yellow shadow-[0_0_6px_rgba(245,230,10,0.5)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              ) : null}
            </Link>
          );
        })}
      </nav>
      </div>

      <div className="ml-auto hidden items-center gap-3 lg:flex">
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
          [Q] / [E]
        </span>
        <span className="flex h-7 min-w-7 items-center justify-center rounded border border-white/15 bg-white/[0.04] px-2 font-mono text-[11px] text-ink-secondary">
          E
        </span>
      </div>
    </div>
  );
}
