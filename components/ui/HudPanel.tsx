import { cn } from "@/lib/cn";
import { CornerBrackets } from "./CornerBrackets";

interface HudPanelProps {
  children: React.ReactNode;
  className?: string;
  /** Show scan-line overlay */
  scanlines?: boolean;
  /** Corner bracket size */
  bracketSize?: number;
  /** Border color override */
  borderColor?: string;
  /** Show status indicator dot (top-left) */
  statusDot?: "green" | "yellow" | "red" | "cyan";
  /** Label in top-right corner */
  label?: string;
}

const STATUS_COLORS = {
  green: "bg-accent-green shadow-[0_0_8px_rgba(74,222,128,0.6)]",
  yellow: "bg-accent-yellow shadow-[0_0_8px_rgba(245,230,10,0.6)]",
  red: "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]",
  cyan: "bg-accent-cyan shadow-[0_0_8px_rgba(95,185,212,0.6)]",
};

export function HudPanel({
  children,
  className,
  scanlines = false,
  bracketSize = 12,
  statusDot,
  label,
}: HudPanelProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border border-white/10 bg-endfield-surface",
        scanlines && "scanlines",
        className,
      )}
    >
      <CornerBrackets
        className="text-accent-yellow/40"
        size={bracketSize}
      />

      {statusDot && (
        <div className="absolute left-3 top-3 z-10 flex items-center gap-2">
          <span className={cn("inline-block h-2 w-2 rounded-full animate-pulse-dot", STATUS_COLORS[statusDot])} />
        </div>
      )}

      {label && (
        <div className="absolute right-3 top-3 z-10">
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
            {label}
          </span>
        </div>
      )}

      <div className="relative z-0 h-full w-full">
        {children}
      </div>
    </div>
  );
}
