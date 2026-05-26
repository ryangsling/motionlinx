"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { CornerBrackets } from "./CornerBrackets";

type RarityTier = "4" | "5" | "6" | "special";

interface StoreCardProps {
  children: React.ReactNode;
  className?: string;
  /** Rarity tier controls the top accent stripe color */
  rarity?: RarityTier | "none";
  /** Whether this item is already owned */
  owned?: boolean;
  /** Callback on card click */
  onClick?: () => void;
  /** Status badge text (e.g. "NEW", "BETA", "LIMITED") */
  badge?: string;
  /** Badge accent color */
  badgeTone?: "yellow" | "cyan" | "orange" | "green" | "purple";
}

const RARITY_STRIPE: Record<string, string> = {
  "4": "bg-rarity-4",
  "5": "bg-rarity-5",
  "6": "bg-rarity-6",
  special: "bg-rarity-special",
  none: "bg-transparent",
};

const BADGE_COLORS: Record<string, string> = {
  yellow: "bg-accent-yellow/90 text-ink-dark",
  cyan: "bg-accent-cyan/90 text-black",
  orange: "bg-accent-orange/90 text-black",
  green: "bg-accent-green/90 text-black",
  purple: "bg-rarity-5/90 text-white",
};

export function StoreCard({
  children,
  className,
  rarity = "none",
  owned = false,
  onClick,
  badge,
  badgeTone = "yellow",
}: StoreCardProps) {
  return (
    <motion.div
      whileHover={!owned ? { scale: 1.02, y: -2 } : undefined}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      onClick={onClick}
      className={cn(
        "relative cursor-pointer select-none overflow-hidden border border-white/10 bg-endfield-surface transition-colors duration-200",
        !owned && "hover:border-white/20 hover:bg-endfield-surface-hover",
        owned && "cursor-default opacity-60",
        className,
      )}
    >
      {/* Rarity stripe */}
      <div className={cn("absolute top-0 left-0 right-0 h-[2px]", RARITY_STRIPE[rarity])} />

      <CornerBrackets
        className={owned ? "text-white/10" : "text-accent-yellow/30"}
        size={8}
        strokeWidth={0.8}
      />

      {/* Owned overlay */}
      {owned && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-[1px]">
          <span className="font-mono text-[11px] uppercase tracking-widest text-accent-green">
            OWNED
          </span>
        </div>
      )}

      {/* Badge */}
      {badge && !owned && (
        <div className="absolute right-2 top-2 z-10">
          <span className={cn("inline-flex h-5 items-center px-2 font-mono text-[9px] uppercase tracking-widest", BADGE_COLORS[badgeTone])}>
            {badge}
          </span>
        </div>
      )}

      <div className={cn("relative z-0 h-full w-full", owned && "pointer-events-none")}>
        {children}
      </div>
    </motion.div>
  );
}
