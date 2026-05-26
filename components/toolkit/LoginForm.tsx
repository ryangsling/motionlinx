"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Lock, Mail, ShieldCheck } from "lucide-react";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { TechLabel } from "@/components/ui/TechLabel";
import { CautionRule } from "@/components/ui/CautionRule";
import { PressableButton } from "@/components/ui/PressableButton";

interface LoginFormProps {
  toolName: string;
  onAuthenticated: () => void;
}

export function LoginForm({ toolName, onAuthenticated }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    // Mocked auth — replace with real flow when toolkit container exposes one.
    setTimeout(() => {
      onAuthenticated();
    }, 480);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto flex w-full max-w-md flex-col gap-6 border border-white/10 bg-bg-panel/95 p-8"
    >
      <CornerBrackets className="text-accent-yellow/60" size={12} />

      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center border border-accent-yellow/60 bg-accent-yellow/10">
          <ShieldCheck className="h-4 w-4 text-accent-yellow" strokeWidth={1.8} />
        </span>
        <div>
          <TechLabel tone="accent">// SECURE GATEWAY</TechLabel>
          <h2 className="text-[18px] font-medium tracking-wide">
            Access {toolName}
          </h2>
        </div>
      </div>

      <CautionRule label="// AUTHORIZED OPERATORS ONLY" />

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <TechLabel tone="secondary">EMAIL</TechLabel>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              strokeWidth={1.75}
            />
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="operator@motionlinx.com"
              className="w-full border border-white/10 bg-bg-base/60 py-2.5 pl-10 pr-3 text-[14px] text-ink-primary placeholder:text-ink-muted/60 focus:border-accent-yellow focus:outline-none"
            />
          </div>
        </label>

        <label className="flex flex-col gap-1.5">
          <TechLabel tone="secondary">PASSPHRASE</TechLabel>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              strokeWidth={1.75}
            />
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••"
              className="w-full border border-white/10 bg-bg-base/60 py-2.5 pl-10 pr-3 text-[14px] text-ink-primary placeholder:text-ink-muted/60 focus:border-accent-yellow focus:outline-none"
            />
          </div>
        </label>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-[12px] text-ink-secondary">
            <input
              type="checkbox"
              className="h-3.5 w-3.5 accent-accent-yellow"
            />
            Persist session
          </label>
          <button
            type="button"
            className="font-mono text-[11px] uppercase tracking-widest text-ink-muted hover:text-accent-yellow"
          >
            // RESET KEY
          </button>
        </div>

        <PressableButton
          type="submit"
          disabled={submitting}
          className="mt-2 h-11 w-full rounded-sm text-[13px] uppercase tracking-widest"
        >
          {submitting ? "VERIFYING…" : "INITIATE SESSION"}
        </PressableButton>
      </form>

      <div className="text-center font-mono text-[10px] uppercase tracking-widest text-ink-muted">
        // SESSION KEY ROTATES EVERY 24H
      </div>
    </motion.div>
  );
}
