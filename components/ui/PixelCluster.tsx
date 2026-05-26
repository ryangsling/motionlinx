import { cn } from "@/lib/cn";

const PALETTE = ["#f5e60a", "#ff9a3c", "#5fb9d4", "#a855f7", "#4ade80", "#ffffff"];

interface PixelClusterProps {
  className?: string;
  cols?: number;
  rows?: number;
}

export function PixelCluster({ className, cols = 6, rows = 3 }: PixelClusterProps) {
  const cells = Array.from({ length: cols * rows }, (_, i) => {
    const seed = (i * 2654435761) >>> 0;
    const colorIdx = seed % (PALETTE.length + 4); // bias toward empty
    return colorIdx < PALETTE.length ? PALETTE[colorIdx] : null;
  });
  return (
    <div
      className={cn("grid gap-[2px]", className)}
      style={{ gridTemplateColumns: `repeat(${cols}, 4px)` }}
      aria-hidden="true"
    >
      {cells.map((c, i) => (
        <span
          key={i}
          className="block h-1 w-1"
          style={{ backgroundColor: c ?? "transparent" }}
        />
      ))}
    </div>
  );
}
