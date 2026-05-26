import { cn } from "@/lib/cn";

interface CautionRuleProps {
  className?: string;
  label?: string;
  tone?: "dark" | "light";
}

export function CautionRule({ className, label, tone = "dark" }: CautionRuleProps) {
  const isDark = tone === "dark";
  return (
    <div
      className={cn(
        "flex items-center gap-4 select-none",
        isDark ? "text-accent-yellow" : "text-ink-dark",
        className,
      )}
    >
      <div className="caution-stripes h-[6px] flex-1 opacity-90" />
      {label ? (
        <span className="font-mono text-[10px] uppercase tracking-widest">
          {label}
        </span>
      ) : null}
      <div className="caution-stripes h-[6px] flex-1 opacity-90" />
    </div>
  );
}
