"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";
import { CATEGORIES, TOOLS, toolsForCategory, type ToolCategoryId } from "@/lib/tools";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { TechLabel } from "@/components/ui/TechLabel";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { ScanDivider } from "@/components/ui/ScanDivider";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ParallaxBg } from "@/components/motion/ParallaxBg";
import { registerGsapPlugins } from "@/lib/gsap-register";

registerGsapPlugins();

const SEO_CATEGORIES: ToolCategoryId[] = ["local", "web", "ai-seo", "content"];

const CATEGORY_META: Record<string, { label: string; desc: string; color: string }> = {
  local: {
    label: "Local Business",
    desc: "Geo-targeted keyword research, GBP audits, citation analysis, and local pack heatmaps.",
    color: "bg-accent-cyan",
  },
  web: {
    label: "Web Search",
    desc: "Technical audits, schema generation, bulk index checking, and site architecture tools.",
    color: "bg-accent-green",
  },
  "ai-seo": {
    label: "AI SEO",
    desc: "AI-search volume forecasting, optimization for LLM surfaces, and crawler access validation.",
    color: "bg-accent-purple",
  },
  content: {
    label: "Content",
    desc: "Beyond-intent briefs, press release generation, and AI-augmented blog post drafting.",
    color: "bg-accent-orange",
  },
};

export function SeoToolkitPage() {
  const [activeCat, setActiveCat] = useState<ToolCategoryId>("local");
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const ctx = gsap.context(() => {
      Object.entries(sectionRefs.current).forEach(([id, el]) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 75%",
          end: "bottom 25%",
          onEnter: () => setActiveCat(id as ToolCategoryId),
          onEnterBack: () => setActiveCat(id as ToolCategoryId),
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative w-full bg-bg-base px-6 py-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(245,230,10,0.3) 0px, transparent 1px)", backgroundSize: "48px 48px" }} />

        {/* Header */}
        <ScrollReveal effect="slide-up">
        <div className="mb-8">
          <TechLabel tone="accent">// SEO-TOOLKIT / FULL CATALOG</TechLabel>
          <h1 className="mt-2 font-display text-[44px] uppercase leading-none tracking-wide text-ink-primary">
            SEO Tools
          </h1>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-ink-secondary">
            Twenty-four tools across four categories. Keyword research, technical
            audits, schema generation, AI optimization, and content workflows.
          </p>
        </div>
        </ScrollReveal>

        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden w-56 shrink-0 lg:block">
            <div className="sticky top-24 space-y-1">
              <span className="mb-3 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                // CATEGORIES
              </span>
              {SEO_CATEGORIES.map((catId) => {
                const meta = CATEGORY_META[catId];
                const isActive = activeCat === catId;
                return (
                  <button
                    key={catId}
                    onClick={() => {
                      setActiveCat(catId);
                      sectionRefs.current[catId]?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={cn(
                      "relative flex w-full items-center gap-3 px-3 py-2.5 text-left font-mono text-[12px] uppercase tracking-wider transition-colors",
                      isActive
                        ? "text-ink-primary"
                        : "text-ink-muted hover:text-ink-secondary",
                    )}
                  >
                    {/* Active indicator line */}
                    {isActive && (
                      <span className="absolute left-0 top-1 bottom-1 w-[2px] bg-accent-yellow shadow-[0_0_6px_rgba(245,230,10,0.5)]" />
                    )}
                    <span className={cn("h-1.5 w-1.5 rounded-full", meta.color)} />
                    {meta.label}
                    <span className="ml-auto font-mono text-[10px] text-ink-muted">
                      {toolsForCategory(catId).length}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 space-y-14">
            {SEO_CATEGORIES.map((catId) => {
              const meta = CATEGORY_META[catId];
              const tools = toolsForCategory(catId);
              return (
                <SeoCategorySection
                  key={catId}
                  id={catId}
                  meta={meta}
                  tools={tools}
                  refs={sectionRefs}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function SeoCategorySection({
  id,
  meta,
  tools,
  refs,
}: {
  id: string;
  meta: { label: string; desc: string; color: string };
  tools: typeof TOOLS;
  refs: React.MutableRefObject<Record<string, HTMLDivElement | null>>;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    refs.current[id] = sectionRef.current;
  }, [id, refs]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll(".tool-card"), {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        },
      });
    }, [el]);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id={`cat-${id}`}>
      <div className="mb-5 flex items-center gap-3">
        <span className={cn("h-2 w-2 rounded-full", meta.color)} />
        <TechLabel tone="accent">// {meta.label.toUpperCase().replace(/-/g, " ")}</TechLabel>
        <span className="font-mono text-[10px] text-ink-muted">
          {tools.length} TOOLS
        </span>
      </div>
      <p className="mb-5 max-w-2xl text-[13px] text-ink-secondary">{meta.desc}</p>
      <ScanDivider className="mb-5" speed="fast" />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {tools.map((tool) => (
          <div key={tool.id} className="tool-card">
            <div className="relative flex h-[116px] cursor-pointer items-center gap-4 overflow-hidden border border-white/10 bg-endfield-surface px-4 transition-colors hover:border-white/20">
              <span className={cn("absolute left-0 top-0 bottom-0 w-[2px]", meta.color)} />
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 bg-white/[0.04] text-ink-secondary">
                <ToolIcon iconKey={tool.iconKey} className="h-5 w-5" strokeWidth={1.4} />
              </div>
              <div className="flex flex-1 flex-col justify-center min-w-0">
                <span className="truncate text-[13px] font-medium tracking-wide text-ink-primary">
                  {tool.name}
                </span>
                <span className="mt-0.5 line-clamp-1 font-mono text-[10px] text-ink-secondary">
                  {tool.description}
                </span>
                <div className="mt-1.5 flex items-center gap-3">
                  <span className="inline-flex h-[18px] items-center border border-white/10 px-1.5 font-mono text-[8px] uppercase tracking-wider text-ink-muted">
                    {tool.status}
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-accent-yellow">
                    {tool.cost}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
