"use client";

import { motion } from "framer-motion";
import { Lock, ShieldCheck } from "lucide-react";
import { useAuthDialog } from "./AuthProvider";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { CautionRule } from "@/components/ui/CautionRule";
import { TechLabel } from "@/components/ui/TechLabel";
import { PressableButton } from "@/components/ui/PressableButton";
import { ToolkitGrid } from "@/components/toolkit/ToolkitGrid";

export function LockedPreview() {
  const { open } = useAuthDialog();

  return (
    <div className="relative w-full">
      {/* Blurred toolkit underneath. Keep it static so users can't interact. */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none blur-[6px] saturate-75"
        style={{ filter: "blur(6px) brightness(0.55)" }}
      >
        <ToolkitGrid />
      </div>

      {/* Centered access panel */}
      <div className="absolute inset-0 z-10 flex items-start justify-center px-4 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md border border-white/10 bg-bg-panel/95 p-7 shadow-[0_0_60px_rgba(0,0,0,0.7)] backdrop-blur"
        >
          <CornerBrackets className="text-accent-yellow/60" size={12} />

          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center border border-accent-yellow/50 bg-accent-yellow/10">
              <Lock className="h-5 w-5 text-accent-yellow" strokeWidth={1.6} />
            </span>
            <div>
              <TechLabel tone="accent">// ERR-401 / RESTRICTED</TechLabel>
              <h2 className="mt-1 font-display text-[24px] uppercase leading-none tracking-wide text-ink-primary">
                Operator Auth Required
              </h2>
            </div>
          </div>

          <p className="mt-4 text-[13px] leading-relaxed text-ink-secondary">
            The SEO Toolkit is gated behind an operator session. Sign in to load
            your scoped credentials, or create a free account to start
            evaluating the modules.
          </p>

          <CautionRule className="mt-5" label="// ZERO-TRUST GATEWAY" />

          <div className="mt-5 flex flex-col gap-2">
            <PressableButton
              type="button"
              onClick={() => open("login")}
              className="h-11 w-full rounded-sm text-[13px] uppercase tracking-widest"
            >
              <ShieldCheck className="h-4 w-4" strokeWidth={1.8} />
              <span>Sign In</span>
            </PressableButton>
            <PressableButton
              type="button"
              variant="ghost"
              onClick={() => open("signup")}
              className="h-11 w-full rounded-sm text-[13px] uppercase tracking-widest"
            >
              Create Account
            </PressableButton>
          </div>

          <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-widest text-ink-muted">
            // PASSWORDS HASHED · COOKIE AES-ENCRYPTED · DATA PERSISTED
          </p>
        </motion.div>
      </div>
    </div>
  );
}
