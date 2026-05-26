"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { TechLabel } from "@/components/ui/TechLabel";
import { HudPanel } from "@/components/ui/HudPanel";
import { ScanDivider } from "@/components/ui/ScanDivider";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

interface SuiteTool {
  name: string;
  description: string;
  status: "active" | "beta" | "coming";
}

const SOCIAL_TOOLS: SuiteTool[] = [
  { name: "Post Scheduler", description: "Schedule and auto-post across Twitter, LinkedIn, and Instagram.", status: "active" },
  { name: "AI Caption Generator", description: "Generate platform-optimized captions from a topic brief.", status: "active" },
  { name: "Engagement Analytics", description: "Track likes, shares, comments, and follower growth.", status: "beta" },
  { name: "Content Calendar", description: "Drag-drop calendar with campaign tagging.", status: "active" },
  { name: "Hashtag Explorer", description: "Discover trending hashtags by niche and platform.", status: "coming" },
];

const EMAIL_TOOLS: SuiteTool[] = [
  { name: "Drag-Drop Builder", description: "Visual email editor with component library.", status: "active" },
  { name: "Template Gallery", description: "Pre-designed templates for newsletters, promos, and drips.", status: "active" },
  { name: "Subscriber Manager", description: "Segment, import, and manage mailing lists.", status: "active" },
  { name: "A/B Test Engine", description: "Test subject lines, CTAs, and send times.", status: "beta" },
  { name: "Performance Reports", description: "Open rates, click rates, and conversion tracking.", status: "active" },
];

const ANALYTICS_TOOLS: SuiteTool[] = [
  { name: "Traffic Dashboard", description: "Real-time visitors, sources, and page-level metrics.", status: "active" },
  { name: "Conversion Funnel", description: "Visual funnel builder with drop-off analysis.", status: "active" },
  { name: "ROI Calculator", description: "Attribution modeling and campaign ROI reporting.", status: "beta" },
  { name: "Custom Reports", description: "Drag-drop report builder with scheduled exports.", status: "active" },
  { name: "Goal Tracking", description: "Set and monitor KPIs with alert thresholds.", status: "active" },
];

export function MarketingSuite() {
  return (
    <div className="relative w-full bg-bg-base px-6 py-10">
      <div className="mx-auto max-w-[1400px]">
        <ScrollReveal effect="slide-up">
        <div className="mb-8">
          <TechLabel tone="accent">// MARKETING-SUITE / CAMPAIGN TERMINAL</TechLabel>
          <h1 className="mt-2 font-display text-[44px] uppercase leading-none tracking-wide text-ink-primary">
            Marketing Suite
          </h1>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-ink-secondary">
            Social media scheduling, email campaigns, and analytics dashboards.
            Deploy and measure multi-channel campaigns from a single console.
          </p>
        </div>
        </ScrollReveal>

        <ScanDivider className="mb-10" label="// MODULES" />

        <ScrollReveal effect="slide-up" stagger={0.1}>
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">
          <SuitePanel
            title="Social Media Manager"
            tag="// SOCIAL"
            tools={SOCIAL_TOOLS}
            statusDot="green"
            accent="border-l-accent-cyan"
          />
          <SuitePanel
            title="Email Campaign Builder"
            tag="// EMAIL"
            tools={EMAIL_TOOLS}
            statusDot="green"
            accent="border-l-accent-orange"
          />
          <SuitePanel
            title="Analytics Dashboard"
            tag="// ANALYTICS"
            tools={ANALYTICS_TOOLS}
            statusDot="yellow"
            accent="border-l-accent-yellow"
          />
        </div>
        </ScrollReveal>

        {/* Protocol Pass subscription cards */}
        <ScrollReveal effect="slide-up" stagger={0.1} threshold={0.1}>
        <div className="mt-14">
          <ScanDivider className="mb-8" label="// SUBSCRIPTION TIERS" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <SubscriptionCard
              name="Starter"
              price="FREE"
              features={["3 social accounts", "1K email sends/mo", "Basic analytics"]}
              tier="free"
            />
            <SubscriptionCard
              name="Growth"
              price="12.99 CR / MO"
              features={["10 social accounts", "25K email sends/mo", "Full analytics + reports", "AI caption generator"]}
              tier="pro"
              highlighted
            />
            <SubscriptionCard
              name="Enterprise"
              price="24.99 CR / MO"
              features={["Unlimited accounts", "Unlimited email sends", "Custom reports + API", "Priority support"]}
              tier="enterprise"
            />
          </div>
        </div>
        </ScrollReveal>
      </div>
    </div>
  );
}

function SuitePanel({
  title,
  tag,
  tools,
  statusDot,
  accent,
}: {
  title: string;
  tag: string;
  tools: SuiteTool[];
  statusDot: "green" | "yellow" | "red";
  accent: string;
}) {
  return (
    <HudPanel scanlines bracketSize={10} statusDot={statusDot} label={tag}>
      <div className="p-5">
        <h3 className="font-display text-[22px] uppercase tracking-wide text-ink-primary">
          {title}
        </h3>
        <div className="mt-4 space-y-2">
          {tools.map((tool) => (
            <div key={tool.name} className="flex items-center justify-between gap-3 border-b border-white/5 py-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-medium text-ink-primary">{tool.name}</span>
                  <StatusPill status={tool.status} />
                </div>
                <p className="mt-0.5 font-mono text-[10px] text-ink-muted truncate">
                  {tool.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </HudPanel>
  );
}

function StatusPill({ status }: { status: SuiteTool["status"] }) {
  const cls = status === "active"
    ? "text-accent-green border-accent-green/30"
    : status === "beta"
      ? "text-accent-cyan border-accent-cyan/30"
      : "text-ink-muted border-white/10";
  return (
    <span className={cn("inline-flex h-[18px] items-center border px-1.5 font-mono text-[8px] uppercase tracking-widest", cls)}>
      {status === "coming" ? "SOON" : status}
    </span>
  );
}

function SubscriptionCard({
  name,
  price,
  features,
  tier,
  highlighted,
}: {
  name: string;
  price: string;
  features: string[];
  tier: string;
  highlighted?: boolean;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className={cn(
        "relative overflow-hidden border bg-endfield-surface transition-colors",
        highlighted
          ? "border-accent-yellow/40 shadow-[0_0_24px_rgba(245,230,10,0.1)]"
          : "border-white/10",
      )}
    >
      <CornerBrackets
        className={highlighted ? "text-accent-yellow/50" : "text-white/20"}
        size={10}
        strokeWidth={0.9}
      />
      {highlighted && (
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent-yellow" />
      )}

      <div className="p-5">
        <div className="flex items-center justify-between">
          <TechLabel tone="accent">// {tier.toUpperCase()}</TechLabel>
          {highlighted && (
            <span className="flex h-5 items-center bg-accent-yellow px-2 font-mono text-[9px] uppercase tracking-widest text-ink-dark">
              RECOMMENDED
            </span>
          )}
        </div>
        <h3 className="mt-3 font-display text-[26px] uppercase leading-none tracking-tight text-ink-primary">
          {name}
        </h3>
        <div className="mt-3 font-mono text-[16px] tabular-nums text-accent-yellow">
          {price}
        </div>
        <ul className="mt-4 space-y-2">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-[12px] text-ink-secondary">
              <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-yellow/60" />
              {f}
            </li>
          ))}
        </ul>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          className={cn(
            "mt-5 inline-flex h-9 w-full items-center justify-center font-mono text-[11px] uppercase tracking-widest transition-colors",
            highlighted
              ? "bg-accent-yellow text-ink-dark hover:brightness-110"
              : "border border-white/15 text-ink-secondary hover:border-white/30 hover:text-ink-primary",
          )}
        >
          {price === "FREE" ? "ACTIVATE" : "SUBSCRIBE"}
        </motion.button>
      </div>
    </motion.div>
  );
}
