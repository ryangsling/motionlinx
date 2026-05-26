import { cn } from "@/lib/cn";

interface ScanDividerProps {
  className?: string;
  label?: string;
  /** Scan-line animation speed: slow | normal | fast */
  speed?: "slow" | "normal" | "fast";
}

const SPEED_MAP = {
  slow: "animate-scan-line [animation-duration:6s]",
  normal: "animate-scan-line",
  fast: "animate-scan-line [animation-duration:1.5s]",
};

export function ScanDivider({
  className,
  label,
  speed = "normal",
}: ScanDividerProps) {
  return (
    <div className={cn("relative flex items-center gap-4", className)}>
      {/* Left line */}
      <div className="relative h-px flex-1 overflow-hidden bg-white/10">
        <div
          className={cn(
            "absolute inset-0 h-full w-1/3 bg-accent-yellow/60",
            SPEED_MAP[speed],
          )}
        />
      </div>

      {/* Label */}
      {label && (
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
          {label}
        </span>
      )}

      {/* Right line */}
      <div className="relative h-px flex-1 overflow-hidden bg-white/10">
        <div
          className={cn(
            "absolute inset-0 h-full w-1/3 bg-accent-yellow/60",
            SPEED_MAP[speed],
          )}
        />
      </div>
    </div>
  );
}
