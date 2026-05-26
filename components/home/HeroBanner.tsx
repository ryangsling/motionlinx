"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { CautionRule } from "@/components/ui/CautionRule";
import { BarcodeCluster } from "@/components/ui/BarcodeCluster";
import { PixelCluster } from "@/components/ui/PixelCluster";
import { TechLabel } from "@/components/ui/TechLabel";
import { PressableButton } from "@/components/ui/PressableButton";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";

export function HeroBanner() {
  return (
    <section className="relative w-full overflow-hidden border-b border-white/5">
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 30% 50%, rgba(245,230,10,0.10), transparent 55%), radial-gradient(ellipse at 80% 70%, rgba(95,185,212,0.08), transparent 60%), linear-gradient(180deg, #0d0d10 0%, #0a0a0c 100%)",
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 opacity-60"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.95 0 0 0 0 0.9 0 0 0 0 0.04 0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      <div className="absolute left-6 top-6 z-10 flex items-center gap-3">
        <span className="flex h-5 w-5 items-center justify-center bg-accent-yellow text-ink-dark">
          <svg viewBox="0 0 12 12" className="h-3 w-3">
            <path d="M2 6 L5 9 L10 3" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </span>
        <TechLabel tone="accent">// QUERY-INDEX 0042 / STATUS NOMINAL</TechLabel>
      </div>

      <div className="absolute right-6 top-6 z-10 flex flex-col items-end gap-1">
        <TechLabel tone="secondary">CYCLE / Q2-2026</TechLabel>
        <div className="flex items-center gap-2">
          <Clock className="h-3 w-3 text-accent-green" strokeWidth={2} />
          <span className="font-mono text-[11px] text-accent-green">
            ENDING IN 23D 14H
          </span>
        </div>
      </div>

      <div className="relative z-10 grid min-h-[68vh] grid-cols-12 gap-6 px-10 pt-24 pb-12">
        <StaggerChildren className="col-span-12 flex flex-col justify-end gap-6 lg:col-span-7">
          <StaggerItem className="flex items-center gap-3">
            <span className="h-px w-10 bg-accent-yellow" />
            <TechLabel tone="accent">LIMITED-TIME ACQUISITION</TechLabel>
            <span className="h-px w-10 bg-accent-yellow/40" />
          </StaggerItem>

          <StaggerItem>
            <p className="font-mono text-[13px] uppercase tracking-widest text-ink-secondary">
              Q2 SEO Sprint
            </p>
          </StaggerItem>

          <StaggerItem>
            <h1 className="font-display text-[clamp(64px,11vw,168px)] leading-[0.86] tracking-tight">
              <span className="text-accent-yellow drop-shadow-[0_0_20px_rgba(245,230,10,0.25)]">
                RANKINGS
              </span>
              <span className="ml-3 text-ink-primary">/</span>
              <span className="block text-ink-primary">GROWTH</span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="max-w-xl text-[15px] leading-relaxed text-ink-secondary">
              Motionlinx operates as a precision growth unit for companies
              that take organic search seriously. Technical audits, content
              systems, link acquisition — engineered to compound, measured to
              the page.
            </p>
          </StaggerItem>

          <StaggerItem className="mt-2 flex flex-wrap items-center gap-3">
            <PressableButton className="h-12 rounded-sm pl-6 pr-4 text-[14px] uppercase tracking-widest">
              <span>Book a Consultation</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
            </PressableButton>
            <PressableButton
              variant="ghost"
              className="h-12 rounded-sm px-6 text-[13px] uppercase tracking-widest"
            >
              View Pricing
            </PressableButton>
            <div className="ml-2 flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-accent-green shadow-[0_0_8px_rgba(74,222,128,0.7)]" />
              <TechLabel tone="secondary">3 SLOTS OPEN — Q2 INTAKE</TechLabel>
            </div>
          </StaggerItem>
        </StaggerChildren>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative col-span-12 hidden min-h-[420px] lg:col-span-5 lg:flex"
        >
          <div className="relative h-full w-full">
            <CornerBrackets className="text-accent-yellow/70" size={14} />
            <div
              className="absolute inset-3 overflow-hidden"
              style={{
                clipPath:
                  "polygon(0 8%, 92% 0, 100% 60%, 96% 100%, 8% 100%, 0 90%)",
                background:
                  "radial-gradient(circle at 30% 40%, rgba(245,230,10,0.18), transparent 60%), radial-gradient(circle at 70% 70%, rgba(95,185,212,0.18), transparent 60%), linear-gradient(135deg, #1a1a1f 0%, #0a0a0c 100%)",
              }}
            >
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full opacity-90"
              >
                <defs>
                  <linearGradient id="weapon-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f5e60a" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#5fb9d4" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                <g
                  stroke="url(#weapon-grad)"
                  strokeWidth="1.4"
                  fill="none"
                  opacity="0.85"
                >
                  <path d="M60 220 L140 180 L260 200 L340 160" />
                  <path d="M80 240 L160 210 L280 230 L350 200" />
                  <path d="M100 260 L180 240 L290 260 L348 240" />
                  <circle cx="200" cy="200" r="120" opacity="0.25" />
                  <circle cx="200" cy="200" r="80" opacity="0.4" />
                  <circle cx="200" cy="200" r="40" opacity="0.7" />
                  <rect x="180" y="100" width="40" height="200" opacity="0.3" />
                  <rect x="120" y="160" width="160" height="80" opacity="0.2" />
                </g>
                <g fill="#f5e60a" opacity="0.85">
                  <circle cx="200" cy="200" r="3" />
                  <circle cx="140" cy="180" r="1.5" />
                  <circle cx="260" cy="200" r="1.5" />
                </g>
                <text
                  x="200"
                  y="350"
                  textAnchor="middle"
                  fill="#a0a0a8"
                  fontFamily="monospace"
                  fontSize="10"
                  letterSpacing="3"
                >
                  TYPE-X SERVICE DEVICE
                </text>
              </svg>
            </div>

            <div className="absolute right-3 top-3 flex flex-col items-end gap-2">
              <span className="flex h-7 items-center gap-1.5 bg-accent-yellow px-2 font-mono text-[10px] uppercase tracking-widest text-ink-dark">
                UP
              </span>
              <PixelCluster />
            </div>

            <div className="absolute bottom-3 left-3">
              <BarcodeCluster bars={18} tone="light" />
            </div>
            <div className="absolute bottom-3 right-3 text-right">
              <TechLabel tone="secondary">
                ONLY USE THIS DEVICE UNDER
              </TechLabel>
              <br />
              <TechLabel tone="secondary">PROFESSIONAL SUPERVISION</TechLabel>
            </div>
          </div>
        </motion.div>
      </div>

      <CautionRule className="relative z-10 px-10" label="// TIER-1 ENGAGEMENT" />
      <div className="h-2" />
    </section>
  );
}
