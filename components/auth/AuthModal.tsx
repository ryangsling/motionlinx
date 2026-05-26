"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Lock, Mail, ShieldCheck, User as UserIcon, X } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { TechLabel } from "@/components/ui/TechLabel";
import { CautionRule } from "@/components/ui/CautionRule";
import { PressableButton } from "@/components/ui/PressableButton";
import { modalOverlay, modalPanel } from "@/lib/animations";
import { loginAction, signupAction } from "@/app/actions/auth";
import { cn } from "@/lib/cn";

export type AuthMode = "login" | "signup";

interface AuthModalProps {
  mode: AuthMode | null;
  onClose: () => void;
  onSwap: (m: AuthMode) => void;
  suppressed?: boolean;
}

export function AuthModal({ mode, onClose, onSwap, suppressed }: AuthModalProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const isOpen = !!mode && !suppressed;

  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  // Reset transient state when the modal closes or switches mode.
  useEffect(() => {
    if (!isOpen) {
      setError(null);
      setPassword("");
    }
  }, [isOpen, mode]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const action = mode === "signup" ? signupAction : loginAction;
      const result = await action(fd);
      if (result.ok) {
        onClose();
        setEmail("");
        setName("");
        setPassword("");
        router.refresh();
      } else {
        setError(result.error);
      }
    });
  }

  return (
    <AnimatePresence>
      {isOpen && mode ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            variants={modalOverlay}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={onClose}
            className="absolute inset-0 bg-black"
          />

          <motion.div
            variants={modalPanel}
            initial="initial"
            animate="animate"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label={mode === "signup" ? "Create account" : "Sign in"}
            className="relative w-full max-w-md overflow-hidden border border-white/10 bg-bg-panel/95 shadow-[0_0_60px_rgba(0,0,0,0.7)] backdrop-blur"
          >
            <CornerBrackets className="text-accent-yellow/60" size={12} />

            <header className="flex items-center justify-between border-b border-white/5 bg-bg-header/80 px-5 py-3">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center border border-accent-yellow/50 bg-accent-yellow/10">
                  <ShieldCheck className="h-3.5 w-3.5 text-accent-yellow" strokeWidth={1.8} />
                </span>
                <div className="flex flex-col leading-none">
                  <TechLabel tone="accent">// SECURE GATEWAY</TechLabel>
                  <h2 className="mt-1 text-[14px] font-medium tracking-wide">
                    {mode === "signup" ? "Create Account" : "Sign In"}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-ink-secondary transition-colors hover:border-white/20 hover:text-ink-primary"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </header>

            {/* Mode tabs */}
            <div className="relative flex border-b border-white/5 bg-bg-base/30">
              {(["login", "signup"] as const).map((m) => {
                const isActive = m === mode;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onSwap(m)}
                    className={cn(
                      "relative flex-1 px-4 py-3 font-mono text-[11px] uppercase tracking-widest transition-colors",
                      isActive
                        ? "text-ink-primary"
                        : "text-ink-muted hover:text-ink-secondary",
                    )}
                  >
                    {m === "login" ? "Sign In" : "Create Account"}
                    {isActive ? (
                      <motion.span
                        layoutId="auth-tab-underline"
                        className="absolute bottom-[-1px] left-4 right-4 h-px bg-accent-yellow shadow-[0_0_6px_rgba(245,230,10,0.5)]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-6 py-6">
              <CautionRule label="// OPERATOR CREDENTIALS" />

              {mode === "signup" ? (
                <Field label="OPERATOR NAME">
                  <UserIcon
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                    strokeWidth={1.75}
                  />
                  <input
                    type="text"
                    name="name"
                    required
                    minLength={2}
                    maxLength={60}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Field Operator"
                    className={inputCls}
                  />
                </Field>
              ) : null}

              <Field label="EMAIL">
                <Mail
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  strokeWidth={1.75}
                />
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete={mode === "signup" ? "email" : "username"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operator@motionlinx.com"
                  className={inputCls}
                />
              </Field>

              <Field label="PASSPHRASE">
                <Lock
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  strokeWidth={1.75}
                />
                <input
                  type="password"
                  name="password"
                  required
                  minLength={8}
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === "signup" ? "At least 8 characters" : "••••••••••"}
                  className={inputCls}
                />
              </Field>

              {error ? (
                <div
                  role="alert"
                  className="border border-accent-orange/40 bg-accent-orange/10 px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-accent-orange"
                >
                  // {error}
                </div>
              ) : null}

              <PressableButton
                type="submit"
                disabled={pending}
                className="mt-1 h-11 w-full rounded-sm text-[13px] uppercase tracking-widest"
              >
                {pending
                  ? "VERIFYING…"
                  : mode === "signup"
                    ? "CREATE ACCOUNT"
                    : "INITIATE SESSION"}
              </PressableButton>

              <p className="text-center font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                {mode === "signup"
                  ? "// PASSWORDS HASHED · SESSION ENCRYPTED"
                  : "// SESSION KEY ROTATES EVERY 30D"}
              </p>
            </form>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

const inputCls =
  "w-full border border-white/10 bg-bg-base/60 py-2.5 pl-10 pr-3 text-[14px] text-ink-primary placeholder:text-ink-muted/60 focus:border-accent-yellow focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <TechLabel tone="secondary">{label}</TechLabel>
      <div className="relative">{children}</div>
    </label>
  );
}
