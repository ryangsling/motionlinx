"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

interface DataPoint {
  label: string;
  value: string;
  trend?: "up" | "down" | "stable";
}

interface DataStreamProps {
  data: DataPoint[];
  className?: string;
  /** Animation speed in seconds for one full cycle */
  speed?: number;
}

function DataPointRow({ point }: { point: DataPoint }) {
  const trendColor =
    point.trend === "up"
      ? "text-accent-green"
      : point.trend === "down"
        ? "text-red-400"
        : "text-ink-muted";

  const trendArrow =
    point.trend === "up" ? "↑" : point.trend === "down" ? "↓" : "—";

  return (
    <span className="mx-6 inline-flex shrink-0 items-center gap-3 font-mono text-[11px] tabular-nums text-ink-secondary">
      <span className="uppercase tracking-wider">{point.label}</span>
      <span className="text-ink-primary">{point.value}</span>
      <span className={trendColor}>{trendArrow}</span>
    </span>
  );
}

export function DataStream({
  data,
  className,
  speed = 25,
}: DataStreamProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const totalWidth = el.scrollWidth / 2;
    const durStr = `${speed}`;

    el.style.setProperty("--stream-duration", `${speed}s`);
    el.style.setProperty("--stream-distance", `-${totalWidth}px`);

    const keyframes = el.ownerDocument.createElement("style");
    keyframes.textContent = `
      @keyframes stream-${durStr.replace(".", "_")} {
        0% { transform: translateX(0); }
        100% { transform: translateX(var(--stream-distance)); }
      }
    `;
    el.ownerDocument.head.appendChild(keyframes);
    el.style.animation = `stream-${durStr.replace(".", "_")} ${speed}s linear infinite`;

    return () => keyframes.remove();
  }, [data, speed]);

  return (
    <div
      ref={containerRef}
      className={cn("flex overflow-hidden whitespace-nowrap", className)}
      aria-hidden="true"
    >
      {/* First copy */}
      <div className="flex shrink-0 items-center">
        {data.map((point, i) => (
          <DataPointRow key={`a-${i}`} point={point} />
        ))}
      </div>
      {/* Duplicate for seamless loop */}
      <div className="flex shrink-0 items-center">
        {data.map((point, i) => (
          <DataPointRow key={`b-${i}`} point={point} />
        ))}
      </div>
    </div>
  );
}
