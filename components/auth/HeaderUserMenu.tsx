"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, LogOut } from "lucide-react";
import { Avatar } from "./Avatar";
import { useAuthDialog } from "./AuthProvider";
import { TechLabel } from "@/components/ui/TechLabel";
import { logoutAction } from "@/app/actions/auth";
import { cn } from "@/lib/cn";
import type { PublicUser } from "./types";

interface HeaderUserMenuProps {
  user: PublicUser | null;
}

export function HeaderUserMenu({ user }: HeaderUserMenuProps) {
  const { open } = useAuthDialog();

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => open("login")}
          className="flex h-9 items-center rounded-full border border-white/10 bg-white/[0.04] px-4 font-mono text-[11px] uppercase tracking-widest text-ink-secondary transition-colors hover:border-white/20 hover:text-ink-primary"
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => open("signup")}
          className="flex h-9 items-center rounded-full bg-accent-yellow px-4 font-mono text-[11px] uppercase tracking-widest text-ink-dark shadow-[0_0_18px_rgba(245,230,10,0.18)] transition-[filter] hover:brightness-110"
        >
          Sign Up
        </button>
      </div>
    );
  }

  return <SignedInChip user={user} />;
}

function SignedInChip({ user }: { user: PublicUser }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      window.addEventListener("mousedown", onClick);
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("mousedown", onClick);
        window.removeEventListener("keydown", onKey);
      };
    }
  }, [open]);

  function handleLogout() {
    startTransition(async () => {
      await logoutAction();
      setOpen(false);
      router.refresh();
    });
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          "flex h-9 items-center gap-2.5 rounded-full border bg-white/[0.04] pl-1.5 pr-3 transition-colors",
          open
            ? "border-white/25 text-ink-primary"
            : "border-white/10 text-ink-secondary hover:border-white/20 hover:text-ink-primary",
        )}
      >
        <Avatar name={user.name} uid={user.uid} size={26} />
        <div className="flex flex-col items-start leading-none">
          <span className="text-[12px] font-medium tracking-wide text-ink-primary">
            {user.name}
          </span>
          <span className="mt-0.5 font-mono text-[10px] tracking-widest text-ink-muted">
            UID-{user.uid}
          </span>
        </div>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-ink-muted transition-transform",
            open ? "rotate-180" : "",
          )}
          strokeWidth={2}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="menu"
            className="absolute right-0 top-[calc(100%+6px)] z-50 w-64 border border-white/10 bg-bg-panel/95 shadow-[0_18px_40px_rgba(0,0,0,0.5)] backdrop-blur"
          >
            <div className="border-b border-white/5 px-4 py-3">
              <div className="flex items-center gap-3">
                <Avatar name={user.name} uid={user.uid} size={36} />
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-medium tracking-wide text-ink-primary">
                    {user.name}
                  </div>
                  <div className="truncate font-mono text-[10px] text-ink-muted">
                    {user.email}
                  </div>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <TechLabel tone="secondary">UID</TechLabel>
                <span className="font-mono text-[12px] tabular-nums text-accent-yellow">
                  {user.uid}
                </span>
              </div>
            </div>

            <button
              type="button"
              role="menuitem"
              onClick={handleLogout}
              disabled={pending}
              className="flex w-full items-center gap-3 px-4 py-3 text-left text-[13px] text-ink-secondary transition-colors hover:bg-white/[0.04] hover:text-ink-primary disabled:opacity-50"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.75} />
              <span>{pending ? "Signing out…" : "Sign out"}</span>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
