import { cn } from "@/lib/cn";

interface BarcodeClusterProps {
  className?: string;
  tone?: "light" | "dark";
  bars?: number;
}

export function BarcodeCluster({
  className,
  tone = "light",
  bars = 22,
}: BarcodeClusterProps) {
  const color = tone === "light" ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.55)";
  // Deterministic pseudo-random pattern so we don't flicker on every render.
  const widths = Array.from({ length: bars }, (_, i) => {
    const seed = (i * 1103515245 + 12345) & 0x7fffffff;
    return ((seed % 4) + 1) * 1.5;
  });
  return (
    <div
      className={cn(
        "flex items-end gap-[2px] animate-barcode-pulse",
        className,
      )}
      aria-hidden="true"
    >
      {widths.map((w, i) => (
        <span
          key={i}
          style={{
            width: `${w}px`,
            height: `${10 + (i % 5) * 2}px`,
            backgroundColor: color,
          }}
        />
      ))}
    </div>
  );
}
