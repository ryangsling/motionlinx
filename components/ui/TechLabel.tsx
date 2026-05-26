import { cn } from "@/lib/cn";

interface TechLabelProps {
  children: React.ReactNode;
  className?: string;
  tone?: "muted" | "secondary" | "accent" | "dark";
}

export function TechLabel({ children, className, tone = "muted" }: TechLabelProps) {
  const toneCls = {
    muted: "text-ink-muted",
    secondary: "text-ink-secondary",
    accent: "text-accent-yellow",
    dark: "text-ink-dark/70",
  }[tone];

  return (
    <span
      className={cn(
        "font-mono text-[10px] uppercase tracking-widest",
        toneCls,
        className,
      )}
    >
      {children}
    </span>
  );
}
