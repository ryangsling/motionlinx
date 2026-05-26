import { cn } from "@/lib/cn";

type Status = "online" | "away" | "busy" | "offline" | "active";

interface StatusDotProps {
  status: Status;
  className?: string;
  /** Show label next to the dot */
  label?: string;
  /** If true, dot pulses continuously */
  pulse?: boolean;
}

const STATUS_CONFIG: Record<Status, { color: string; label: string }> = {
  online: { color: "bg-accent-green shadow-[0_0_8px_rgba(74,222,128,0.6)]", label: "Online" },
  away: { color: "bg-accent-yellow shadow-[0_0_8px_rgba(245,230,10,0.6)]", label: "Away" },
  busy: { color: "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]", label: "Busy" },
  offline: { color: "bg-ink-muted shadow-[0_0_8px_rgba(107,107,114,0.4)]", label: "Offline" },
  active: { color: "bg-accent-cyan shadow-[0_0_8px_rgba(95,185,212,0.6)]", label: "Active" },
};

export function StatusDot({
  status,
  className,
  label,
  pulse = true,
}: StatusDotProps) {
  const cfg = STATUS_CONFIG[status];

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className={cn(
          "inline-block h-2 w-2 rounded-full",
          pulse && "animate-pulse-dot",
          cfg.color,
        )}
        aria-label={cfg.label}
      />
      {label && (
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
          {label}
        </span>
      )}
    </span>
  );
}
