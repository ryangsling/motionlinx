"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useStore } from "./StoreProvider";

const CREDIT_PACKS = [
  { credits: 50, label: "Starter Pack", priceLabel: "$4.99" },
  { credits: 200, label: "Pro Pack", priceLabel: "$14.99", popular: true },
  { credits: 1000, label: "Agency Pack", priceLabel: "$49.99" },
];

interface PurchaseCreditsDialogProps {
  open: boolean;
  onClose: () => void;
}

export function PurchaseCreditsDialog({ open, onClose }: PurchaseCreditsDialogProps) {
  const { refresh } = useStore();

  async function handlePurchase(credits: number) {
    try {
      const res = await fetch("/api/store/add-credits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credits }),
      });
      if (res.ok) {
        await refresh();
        onClose();
      }
    } catch {
      // silently fail
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm border border-white/10 bg-bg-base p-6"
          >
            <button
              onClick={onClose}
              className="absolute right-3 top-3 text-ink-muted hover:text-ink-primary"
              aria-label="Close"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <div className="mb-5 flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                TOP UP CREDITS
              </span>
            </div>

            <p className="mb-5 font-mono text-[11px] leading-relaxed text-ink-secondary">
              Select a credit pack to add to your balance.
            </p>

            <div className="flex flex-col gap-3">
              {CREDIT_PACKS.map((pack) => (
                <button
                  key={pack.credits}
                  onClick={() => handlePurchase(pack.credits)}
                  className={cn(
                    "group relative flex items-center justify-between border px-4 py-3 text-left transition-colors",
                    pack.popular
                      ? "border-accent-yellow/50 bg-accent-yellow/5"
                      : "border-white/10 bg-white/[0.03] hover:border-white/20",
                  )}
                >
                  {pack.popular && (
                    <span className="absolute -top-2 right-3 inline-flex h-4 items-center bg-accent-yellow px-2 font-mono text-[8px] uppercase tracking-widest text-black">
                      BEST VALUE
                    </span>
                  )}
                  <div>
                    <div className="font-mono text-[12px] tracking-wide text-ink-primary">
                      {pack.credits} CR
                    </div>
                    <div className="font-mono text-[9px] text-ink-muted">
                      {pack.label}
                    </div>
                  </div>
                  <div className="font-mono text-[11px] text-accent-yellow">
                    {pack.priceLabel}
                  </div>
                </button>
              ))}
            </div>

            <p className="mt-4 font-mono text-[9px] leading-relaxed text-ink-muted">
              Payment processing is simulated. Credits are added immediately on selection.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function cn(...inputs: (string | false | undefined | null)[]): string {
  return inputs.filter(Boolean).join(" ");
}
