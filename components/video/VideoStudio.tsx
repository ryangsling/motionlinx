"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { TechLabel } from "@/components/ui/TechLabel";
import { HudPanel } from "@/components/ui/HudPanel";
import { ScanDivider } from "@/components/ui/ScanDivider";
import { StatusDot } from "@/components/ui/StatusDot";
import { StoreCard } from "@/components/ui/StoreCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const RECENT_PROJECTS = [
  { name: "Q3 Brand Launch.mov", status: "exporting", date: "2026-05-23", format: "4K H.264" },
  { name: "Tutorial - Final Cut.mov", status: "ready", date: "2026-05-22", format: "1080p H.265" },
  { name: "Social Ad Compilation.mp4", status: "ready", date: "2026-05-20", format: "1080p H.264" },
  { name: "Product Teaser Draft.mov", status: "draft", date: "2026-05-18", format: "4K ProRes" },
];

const TEMPLATES = [
  { name: "Intro Pack — Cyber", duration: "15s", tags: ["intr", "cyber"] },
  { name: "Outro — Minimal", duration: "10s", tags: ["outro", "clean"] },
  { name: "Social Ad — Product", duration: "30s", tags: ["social", "product"] },
  { name: "Lower Thirds — Tech", duration: "—", tags: ["graphic", "tech"] },
];

const EXPORT_QUEUE = [
  { project: "Q3 Brand Launch.mov", format: "4K H.264", progress: 73 },
  { project: "Social Cutdown.mp4", format: "1080p H.265", progress: 100 },
];

export function VideoStudio() {
  return (
    <div className="relative w-full px-6 py-10">
      <div className="mx-auto max-w-[1400px]">
        <ScrollReveal effect="slide-up">
        <div className="mb-8">
          <TechLabel tone="accent">// VIDEO-STUDIO / EDIT BAY</TechLabel>
          <h1 className="mt-2 font-display text-[44px] uppercase leading-none tracking-wide text-ink-primary">
            Video Studio
          </h1>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-ink-secondary">
            Browser-based editing, templates, and export pipeline. Cut, composite,
            and deliver from one workspace.
          </p>
        </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Editor panel */}
          <div className="xl:col-span-2">
            <HudPanel scanlines bracketSize={10} statusDot="green" label="// EDITOR">
              <div className="flex flex-col p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[20px] uppercase tracking-wide text-ink-primary">
                    Timeline Editor
                  </h3>
                  <div className="flex items-center gap-3">
                    <StatusDot status="active" pulse />
                    <span className="font-mono text-[10px] text-ink-muted">ONLINE</span>
                  </div>
                </div>

                {/* Mock editor canvas */}
                <div className="mt-4 aspect-video w-full border border-white/10 bg-bg-base flex items-center justify-center">
                  <div className="text-center">
                    <svg viewBox="0 0 48 48" className="mx-auto h-10 w-10 text-ink-muted" fill="none" stroke="currentColor" strokeWidth="1.2">
                      <rect x="6" y="12" width="24" height="24" rx="2" />
                      <polygon points="33,18 44,24 33,30" />
                    </svg>
                    <p className="mt-2 font-mono text-[11px] text-ink-muted">
                      Open a project to start editing
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      className="mt-3 inline-flex h-8 items-center border border-white/15 px-4 font-mono text-[10px] uppercase tracking-widest text-ink-secondary transition-colors hover:border-white/30 hover:text-ink-primary"
                    >
                      NEW PROJECT
                    </motion.button>
                  </div>
                </div>

                {/* Timeline mock */}
                <div className="mt-3 flex h-8 items-center gap-1 border border-white/10 bg-bg-base/60 px-2">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "h-4 flex-1",
                        i < 8 ? "bg-accent-cyan/40" : i < 14 ? "bg-accent-orange/40" : "bg-accent-yellow/40",
                      )}
                      style={{ opacity: i < 8 ? 0.8 : i < 14 ? 0.6 : 0.4 }}
                    />
                  ))}
                  <span className="ml-2 font-mono text-[9px] text-ink-muted">00:00 — 00:32</span>
                </div>
              </div>
            </HudPanel>

            {/* Recent projects */}
            <div className="mt-6">
              <ScanDivider className="mb-4" label="// RECENT PROJECTS" speed="fast" />
              <div className="space-y-2">
                {RECENT_PROJECTS.map((proj) => (
                  <motion.div
                    key={proj.name}
                    whileHover={{ scale: 1.005 }}
                    className="flex items-center justify-between border border-white/10 bg-endfield-surface px-4 py-3 transition-colors hover:border-white/20"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <StatusDot
                        status={proj.status === "exporting" ? "busy" : proj.status === "ready" ? "online" : "away"}
                        pulse={proj.status === "exporting"}
                      />
                      <div className="min-w-0">
                        <span className="truncate text-[13px] text-ink-primary">{proj.name}</span>
                        <span className="ml-2 font-mono text-[10px] text-ink-muted">{proj.date}</span>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] text-ink-muted">{proj.format}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Templates */}
            <HudPanel scanlines bracketSize={10} statusDot="cyan" label="// TEMPLATES">
              <div className="p-5">
                <h3 className="font-display text-[18px] uppercase tracking-wide text-ink-primary">Templates</h3>
                <div className="mt-4 space-y-2">
                  {TEMPLATES.map((tpl) => (
                    <StoreCard key={tpl.name} rarity="none" badgeTone="cyan">
                      <div className="flex items-center justify-between px-4 py-3">
                        <div>
                          <span className="text-[13px] text-ink-primary">{tpl.name}</span>
                          <div className="mt-0.5 flex gap-1.5">
                            {tpl.tags.map((tag) => (
                              <span key={tag} className="font-mono text-[8px] uppercase tracking-wider text-ink-muted">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <span className="font-mono text-[11px] text-ink-muted">{tpl.duration}</span>
                      </div>
                    </StoreCard>
                  ))}
                </div>
              </div>
            </HudPanel>

            {/* Export queue */}
            <HudPanel scanlines bracketSize={10} statusDot="yellow" label="// EXPORTS">
              <div className="p-5">
                <h3 className="font-display text-[18px] uppercase tracking-wide text-ink-primary">Export Queue</h3>
                <div className="mt-4 space-y-3">
                  {EXPORT_QUEUE.map((job) => (
                    <div key={job.project}>
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="text-ink-primary truncate">{job.project}</span>
                        <span className="font-mono text-[10px] text-ink-muted">{job.format}</span>
                      </div>
                      <div className="mt-1 h-1 w-full bg-white/10">
                        <div
                          className={cn(
                            "h-full transition-all",
                            job.progress === 100 ? "bg-accent-green" : "bg-accent-yellow",
                          )}
                          style={{ width: `${job.progress}%` }}
                        />
                      </div>
                      <span className="font-mono text-[9px] text-ink-muted">
                        {job.progress === 100 ? "COMPLETE" : `${job.progress}%`}
                      </span>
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
