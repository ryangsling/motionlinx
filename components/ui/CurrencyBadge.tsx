"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/cn";

type CurrencyType = "CR" | "GP" | "KEYS";

interface CurrencyBadgeProps {
  amount: number | string;
  type: CurrencyType;
  className?: string;
  animate?: boolean;
}

const CURRENCY_CONFIG = {
  CR: { icon: "◆", color: "text-accent-cyan", label: "Credits" },
  GP: { icon: "◇", color: "text-accent-yellow", label: "Gold Premium" },
  KEYS: { icon: "⬡", color: "text-accent-purple", label: "Unlock Keys" },
};

export function CurrencyBadge({
  amount,
  type,
  className,
  animate = true,
}: CurrencyBadgeProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const cfg = CURRENCY_CONFIG[type];
  const numAmount = typeof amount === "number" ? amount : parseInt(amount as string, 10) || 0;

  useEffect(() => {
    if (!animate) return;
    const el = spanRef.current;
    if (!el || !numAmount) return;

    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: numAmount,
        duration: 0.8,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = Math.floor(obj.val).toLocaleString();
        },
      });
    }, [el]);

    return () => ctx.revert();
  }, [numAmount, animate]);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-[13px] tabular-nums",
        cfg.color,
        className,
      )}
      title={cfg.label}
    >
      <span className="text-[10px]" aria-hidden="true">{cfg.icon}</span>
      <span ref={spanRef}>{typeof amount === "number" ? amount.toLocaleString() : amount}</span>
    </span>
  );
}
