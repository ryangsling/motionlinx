"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { TechLabel } from "@/components/ui/TechLabel";
import { staggerItem } from "@/lib/animations";

export interface ServicePreviewItem {
  id: string;
  name: string;
  tagline: string;
  pricing: string;
  duration: string;
  rarity: "4" | "5" | "6" | "special";
  isNew?: boolean;
  href?: string;
  accentSvg: React.ReactNode;
}

interface ServicePreviewProps {
  item: ServicePreviewItem;
  index: number;
}

const RARITY_COLOR: Record<ServicePreviewItem["rarity"], string> = {
  "4": "bg-rarity-4",
  "5": "bg-rarity-5",
  "6": "bg-rarity-6",
  special: "bg-rarity-special",
};

export function ServicePreview({ item, index }: ServicePreviewProps) {
  return (
    <motion.div variants={staggerItem} className="group relative">
      <Link
        href={item.href ?? "#"}
        className="relative block overflow-hidden bg-bg-panel"
      >
        <motion.div
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="relative"
        >
          <div className="relative h-[200px] w-full overflow-hidden">
            <motion.div
              whileHover={{ scale: 1.06 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 30% 40%, rgba(245,230,10,0.18), transparent 60%), radial-gradient(circle at 70% 70%, rgba(95,185,212,0.16), transparent 60%), linear-gradient(135deg, #1a1a1f 0%, #0a0a0c 100%)",
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                {item.accentSvg}
              </div>
            </motion.div>

            <CornerBrackets className="text-accent-yellow/60" size={12} />

            <div className="absolute left-3 top-3 flex items-center gap-2">
              {item.isNew ? (
                <span className="flex h-6 items-center bg-accent-orange px-2 font-mono text-[10px] uppercase tracking-widest text-ink-dark">
                  NEW
                </span>
              ) : null}
              <TechLabel tone="accent">
                // SVC-{String(index + 1).padStart(2, "0")}
              </TechLabel>
            </div>

            <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-sm bg-black/60 px-2 py-1 backdrop-blur">
              <Clock className="h-3 w-3 text-accent-green" strokeWidth={2} />
              <span className="font-mono text-[10px] text-accent-green">
                {item.duration}
              </span>
            </div>
          </div>

          <div className="relative flex items-center justify-between border-t border-white/5 bg-bg-header/90 px-4 py-3">
            <div className="flex flex-col">
              <TechLabel tone="secondary">// SERVICE TIER</TechLabel>
              <span className="mt-1 text-[15px] font-medium tracking-wide text-ink-primary">
                {item.name}
              </span>
              <span className="mt-0.5 text-[12px] text-ink-secondary">
                {item.tagline}
              </span>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="font-mono text-[11px] tracking-wide text-accent-yellow">
                {item.pricing}
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-ink-secondary transition-colors group-hover:text-accent-yellow"
                strokeWidth={2}
              />
            </div>
          </div>

          <div className={`h-1 w-full ${RARITY_COLOR[item.rarity]}`} />
        </motion.div>
      </Link>
    </motion.div>
  );
}
