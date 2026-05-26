"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "outline" | "clip";

interface PressableButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: Variant;
}

export function PressableButton({
  className,
  variant = "primary",
  children,
  ...rest
}: PressableButtonProps) {
  const variantCls = {
    primary:
      "bg-accent-yellow text-ink-dark hover:brightness-110 shadow-[0_0_24px_rgba(245,230,10,0.18)]",
    ghost:
      "bg-white/[0.06] text-ink-primary hover:bg-white/[0.12] border border-white/10",
    outline:
      "border border-accent-yellow text-accent-yellow hover:bg-accent-yellow/10",
    clip:
      "bg-accent-yellow text-ink-dark hover:brightness-110 clip-corners shadow-[0_0_24px_rgba(245,230,10,0.25)]",
  }[variant];

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-200",
        variantCls,
        className,
      )}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
