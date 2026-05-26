"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { findTab } from "@/lib/tabs";
import { TechLabel } from "@/components/ui/TechLabel";
import { CurrencyBadge } from "@/components/ui/CurrencyBadge";
import { HeaderUserMenu } from "@/components/auth/HeaderUserMenu";
import { PurchaseCreditsDialog } from "@/components/store/PurchaseCreditsDialog";
import { useStore } from "@/components/store/StoreProvider";
import type { PublicUser } from "@/components/auth/types";

interface HeaderProps {
  user: PublicUser | null;
}

export function Header({ user }: HeaderProps) {
  const pathname = usePathname();
  const activeTab = useMemo(() => findTab(pathname), [pathname]);
  const { balance } = useStore();
  const [creditsOpen, setCreditsOpen] = useState(false);

  return (
    <header className="relative flex h-16 w-full items-center justify-between border-b border-white/5 bg-bg-header px-6">
      <div className="flex items-center gap-4">
        <motion.div
          initial={{ rotate: -8, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
          className="flex h-8 w-8 items-center justify-center"
        >
          <svg viewBox="0 0 32 32" className="h-7 w-7 text-accent-yellow">
            <path
              d="M4 22 L12 6 L20 22 Z"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
            />
            <path
              d="M14 22 L22 22 L26 14"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
              opacity="0.55"
            />
            <circle cx="12" cy="14" r="1.5" fill="currentColor" />
          </svg>
        </motion.div>

        <div className="flex flex-col leading-none">
          <TechLabel>ARSENAL TERMINAL / v2.4.1</TechLabel>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-[12px] text-accent-yellow">//</span>
            <h1 className="text-[15px] font-medium tracking-wide text-ink-primary">
              {activeTab.id === "store"
                ? "Digital Marketing Arsenal"
                : activeTab.label}
            </h1>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Multi-currency strip */}
        <div className="hidden items-center gap-3 sm:flex">
          <div className="flex h-8 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3">
            <CurrencyBadge amount={balance?.credits ?? 0} type="CR" />
            <span className="h-3 w-px bg-white/10" />
            <CurrencyBadge amount={balance?.goldPremium ?? 0} type="GP" />
            <span className="h-3 w-px bg-white/10" />
            <CurrencyBadge amount={balance?.unlockKeys ?? 0} type="KEYS" />
          </div>
          <button
            type="button"
            onClick={() => setCreditsOpen(true)}
            aria-label="Add credits"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-ink-secondary transition-colors hover:border-white/20 hover:text-ink-primary"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        </div>

        <HeaderUserMenu user={user} />

        <PurchaseCreditsDialog open={creditsOpen} onClose={() => setCreditsOpen(false)} />
      </div>
    </header>
  );
}
