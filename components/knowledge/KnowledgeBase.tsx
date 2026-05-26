"use client";

import { useState, useEffect, useRef } from "react";
import { Search, Terminal } from "lucide-react";
import { gsap } from "gsap";
import { cn } from "@/lib/cn";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { TechLabel } from "@/components/ui/TechLabel";
import { HudPanel } from "@/components/ui/HudPanel";
import { ScanDivider } from "@/components/ui/ScanDivider";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { registerGsapPlugins } from "@/lib/gsap-register";

registerGsapPlugins();

interface DocEntry {
  title: string;
  description: string;
  category: string;
  readTime: string;
}

const DOCS: DocEntry[] = [
  { title: "Getting Started — Quick Deploy", description: "Set up your arsenal terminal in under 5 minutes.", category: "guides", readTime: "4 min" },
  { title: "SEO Toolkit — API Reference", description: "Complete API docs for all 24 SEO tool endpoints.", category: "reference", readTime: "12 min" },
  { title: "Marketing Suite — Campaign Setup", description: "Configure social and email campaigns end-to-end.", category: "guides", readTime: "8 min" },
  { title: "Video Studio — Editing Workflows", description: "Timeline editing, transitions, and export best practices.", category: "guides", readTime: "10 min" },
  { title: "Export Formats & Codec Guide", description: "Supported formats, resolution presets, and codec recommendations.", category: "reference", readTime: "6 min" },
  { title: "Keyboard Shortcuts Reference", description: "Full list of terminal and editor keyboard shortcuts.", category: "reference", readTime: "3 min" },
  { title: "Troubleshooting — Common Issues", description: "Solutions for the most frequently encountered problems.", category: "troubleshooting", readTime: "7 min" },
  { title: "Account & Billing FAQ", description: "Subscription management, invoicing, and plan changes.", category: "troubleshooting", readTime: "5 min" },
];

const CHANGELOG = [
  { version: "v2.4.1", date: "2026-05-20", entries: ["New: Social Scheduler integration", "Fix: Analytics dashboard latency", "Improve: Export pipeline throughput +23%"] },
  { version: "v2.4.0", date: "2026-05-06", entries: ["New: Video Studio beta", "New: 5 marketing suite tools", "Improve: Store catalog search"] },
  { version: "v2.3.2", date: "2026-04-22", entries: ["Fix: Schema generator JSON-LD validation", "Improve: Tool card hover states"] },
  { version: "v2.3.1", date: "2026-04-08", entries: ["New: Currency badge animations", "Fix: Mobile tab belt overflow"] },
];

const CATEGORIES = [
  { id: "all", label: "All Docs" },
  { id: "guides", label: "Guides" },
  { id: "reference", label: "Reference" },
  { id: "troubleshooting", label: "Troubleshooting" },
];

export function KnowledgeBase() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = terminalRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll(".log-line"), {
        opacity: 0,
        x: -10,
        duration: 0.4,
        stagger: 0.08,
        ease: "power2.out",
      });
    }, [terminalRef]);
    return () => ctx.revert();
  }, []);

  const filtered = DOCS.filter((doc) => {
    if (activeCategory !== "all" && doc.category !== activeCategory) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return doc.title.toLowerCase().includes(q) || doc.description.toLowerCase().includes(q);
  });

  return (
    <div className="relative w-full bg-bg-base px-6 py-10">
      <div className="mx-auto max-w-[1400px]">
        <ScrollReveal effect="slide-up">
        <div className="mb-8">
          <TechLabel tone="accent">// KNOWLEDGE / DOCUMENTATION ARCHIVE</TechLabel>
          <h1 className="mt-2 font-display text-[44px] uppercase leading-none tracking-wide text-ink-primary">
            Knowledge
          </h1>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-ink-secondary">
            Documentation, guides, API references, and release notes for the
            digital marketing arsenal.
          </p>
        </div>
        </ScrollReveal>

        {/* Search + filters */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" strokeWidth={1.5} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search documentation..."
              className="h-9 w-full border border-white/10 bg-bg-base/60 pl-9 pr-3 font-mono text-[12px] text-ink-primary placeholder-ink-muted outline-none transition-colors focus:border-accent-yellow/50"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "inline-flex h-8 items-center border px-3 font-mono text-[10px] uppercase tracking-widest transition-colors",
                  activeCategory === cat.id
                    ? "border-accent-yellow/50 bg-accent-yellow/10 text-accent-yellow"
                    : "border-white/10 text-ink-muted hover:border-white/25 hover:text-ink-secondary",
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">
          {/* Docs grid */}
          <div className="xl:col-span-2 space-y-3">
            {filtered.map((doc) => (
              <div
                key={doc.title}
                className="group flex cursor-pointer items-center justify-between border border-white/10 bg-endfield-surface px-5 py-4 transition-colors hover:border-white/20"
              >
                <div className="min-w-0 flex-1">
                  <span className="text-[14px] font-medium tracking-wide text-ink-primary group-hover:text-accent-yellow transition-colors">
                    {doc.title}
                  </span>
                  <p className="mt-1 font-mono text-[11px] text-ink-secondary">
                    {doc.description}
                  </p>
                  <div className="mt-1.5 flex items-center gap-3">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                      {doc.category}
                    </span>
                    <span className="font-mono text-[9px] text-ink-muted">{doc.readTime}</span>
                  </div>
                </div>
                <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-accent-yellow transition-colors" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 4 L10 8 L6 12" />
                </svg>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="flex min-h-[160px] items-center justify-center border border-white/10 bg-endfield-surface">
                <p className="font-mono text-[12px] text-ink-muted">No documentation found.</p>
              </div>
            )}
          </div>

          {/* Sidebar — Changelog terminal */}
          <div>
            <HudPanel scanlines bracketSize={10} statusDot="cyan" label="// CHANGELOG">
              <div ref={terminalRef} className="p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Terminal className="h-4 w-4 text-accent-cyan" strokeWidth={1.5} />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent-cyan">release.log</span>
                </div>
                <div className="space-y-4">
                  {CHANGELOG.map((release) => (
                    <div key={release.version} className="log-line">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-accent-yellow">{release.version}</span>
                        <span className="font-mono text-[9px] text-ink-muted">{release.date}</span>
                      </div>
                      <ul className="mt-1 space-y-0.5">
                        {release.entries.map((entry, i) => (
                          <li key={i} className="flex items-start gap-2 font-mono text-[10px] text-ink-secondary">
                            <span className="mt-0.5 h-1 w-1 shrink-0 rounded-full bg-accent-cyan/60" />
                            {entry}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </HudPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
