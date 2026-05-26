"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";
import { TechLabel } from "@/components/ui/TechLabel";
import { CornerBrackets } from "@/components/ui/CornerBrackets";

interface Tier {
  id: string;
  name: string;
  blurb: string;
  price: string;
  tier: "free" | "pro" | "enterprise";
  highlights: string[];
}

interface CaseStudy {
  id: string;
  vertical: string;
  result: string;
  detail: string;
}

interface Post {
  id: string;
  title: string;
  date: string;
  read: string;
}

interface MarketingGridProps {
  tiers: Tier[];
  cases: CaseStudy[];
  posts: Post[];
}

const TIER_BAR: Record<Tier["tier"], string> = {
  free: "bg-rarity-4",
  pro: "bg-rarity-5",
  enterprise: "bg-rarity-6",
};

export function MarketingGrid({ tiers, cases, posts }: MarketingGridProps) {
  return (
    <div className="grid grid-cols-12 gap-6 px-8 py-10 text-ink-dark">
      <section className="col-span-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <TechLabel tone="dark">// PROGRAMS</TechLabel>
            <h2 className="mt-2 font-display text-[36px] uppercase leading-none tracking-wide">
              Service Tiers
            </h2>
            <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-ink-dark/70">
              Three engagement levels, each with a defined intake, deliverable
              cadence, and exit criteria.
            </p>
          </div>
        </div>

        <StaggerChildren className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {tiers.map((t) => (
            <motion.div
              key={t.id}
              variants={{
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.025 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative overflow-hidden bg-white shadow-[0_1px_0_rgba(0,0,0,0.05)]"
            >
              <CornerBrackets className="text-ink-dark/30" size={10} />
              <div className="flex items-center justify-between px-5 pt-5">
                <TechLabel tone="dark">// TIER</TechLabel>
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-dark/60">
                  {t.tier.toUpperCase()}
                </span>
              </div>
              <div className="px-5 pt-3">
                <h3 className="font-display text-[24px] uppercase leading-none tracking-wide">
                  {t.name}
                </h3>
                <p className="mt-2 text-[12px] text-ink-dark/70">{t.blurb}</p>
                <div className="mt-4 font-mono text-[18px] tabular-nums">
                  {t.price}
                </div>
              </div>
              <ul className="mt-4 flex flex-col gap-1 border-t border-black/5 px-5 py-4 text-[12px] text-ink-dark/80">
                {t.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-accent-yellow" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className={`h-1 w-full ${TIER_BAR[t.tier]}`} />
            </motion.div>
          ))}
        </StaggerChildren>
      </section>

      <section className="col-span-12 lg:col-span-7">
        <div className="mb-6">
          <TechLabel tone="dark">// FIELD CASES</TechLabel>
          <h2 className="mt-2 font-display text-[28px] uppercase leading-none tracking-wide">
            Case Studies
          </h2>
        </div>
        <StaggerChildren className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {cases.map((c) => (
            <StaggerItem
              key={c.id}
              className="relative bg-white p-5 shadow-[0_1px_0_rgba(0,0,0,0.05)]"
            >
              <CornerBrackets className="text-ink-dark/25" size={9} />
              <TechLabel tone="dark">// {c.vertical}</TechLabel>
              <div className="mt-2 font-display text-[24px] uppercase leading-none tracking-wide text-accent-yellow drop-shadow-[0_0_8px_rgba(245,230,10,0.0)]">
                <span className="text-ink-dark">{c.result}</span>
              </div>
              <p className="mt-2 text-[12px] leading-relaxed text-ink-dark/70">
                {c.detail}
              </p>
              <Link
                href="#"
                className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest text-ink-dark hover:text-accent-yellow"
              >
                READ BRIEF
                <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
              </Link>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </section>

      <section className="col-span-12 lg:col-span-5">
        <div className="mb-6">
          <TechLabel tone="dark">// JOURNAL</TechLabel>
          <h2 className="mt-2 font-display text-[28px] uppercase leading-none tracking-wide">
            Recent Writing
          </h2>
        </div>
        <StaggerChildren className="flex flex-col gap-3">
          {posts.map((p) => (
            <StaggerItem key={p.id}>
              <Link
                href="#"
                className="group flex items-center justify-between gap-4 border border-black/10 bg-white px-4 py-3 transition-colors hover:border-accent-yellow"
              >
                <div className="min-w-0">
                  <div className="truncate text-[14px] font-medium tracking-wide">
                    {p.title}
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-[11px] text-ink-dark/60">
                    <span className="font-mono">{p.date}</span>
                    <span className="h-3 w-px bg-ink-dark/20" />
                    <span>{p.read}</span>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-ink-dark/50 transition-colors group-hover:text-accent-yellow"
                  strokeWidth={2}
                />
              </Link>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </section>
    </div>
  );
}
