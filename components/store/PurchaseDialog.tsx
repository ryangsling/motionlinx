"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertTriangle, Check } from "lucide-react";
import { useStore } from "./StoreProvider";

interface PurchaseDialogProps {
  open: boolean;
  onClose: () => void;
  toolId: string;
  toolName: string;
  costCredits: number;
}

export function PurchaseDialog({ open, onClose, toolId, toolName, costCredits }: PurchaseDialogProps) {
  const { balance, refresh } = useStore();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const canAfford = balance !== null && balance.credits >= costCredits;

  async function handlePurchase() {
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/store/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toolId, costCredits }),
      });
      if (res.ok) {
        setStatus("success");
        await refresh();
        setTimeout(() => {
          onClose();
          setStatus("idle");
        }, 1500);
      } else {
        const data = await res.json();
        setErrorMsg(data.error ?? "Purchase failed");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error");
      setStatus("error");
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
                UNLOCK TOOL
              </span>
            </div>

            <h3 className="mb-1 text-[16px] font-medium tracking-wide text-ink-primary">
              {toolName}
            </h3>
            <p className="mb-5 font-mono text-[12px] text-ink-secondary">
              Cost: <span className="text-accent-yellow">{costCredits} CR</span>
            </p>

            {status === "success" ? (
              <div className="flex items-center gap-2 text-accent-green">
                <Check className="h-4 w-4" strokeWidth={2} />
                <span className="font-mono text-[12px]">Tool unlocked</span>
              </div>
            ) : (
              <>
                <div className="mb-4 flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                  <span>Balance: {balance?.credits ?? "—"} CR</span>
                  <span className="text-white/20">|</span>
                  <span className={canAfford ? "text-accent-green" : "text-accent-orange"}>
                    After: {balance !== null ? balance.credits - costCredits : "—"} CR
                  </span>
                </div>

                {!canAfford && status === "idle" && (
                  <div className="mb-4 flex items-start gap-2 rounded border border-accent-orange/30 bg-accent-orange/10 p-3">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-orange" strokeWidth={1.5} />
                    <span className="font-mono text-[10px] leading-relaxed text-accent-orange">
                      Insufficient credits. Purchase more credits to unlock this tool.
                    </span>
                  </div>
                )}

                {status === "error" && (
                  <div className="mb-4 rounded border border-red-500/30 bg-red-500/10 p-3 font-mono text-[10px] text-red-400">
                    {errorMsg}
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={onClose}
                    className="flex-1 border border-white/10 py-2.5 font-mono text-[11px] uppercase tracking-wider text-ink-secondary transition-colors hover:border-white/20 hover:text-ink-primary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handlePurchase}
                    disabled={!canAfford || status === "loading"}
                    className="flex-1 border border-accent-yellow/50 bg-accent-yellow/10 py-2.5 font-mono text-[11px] uppercase tracking-wider text-accent-yellow transition-colors hover:bg-accent-yellow/20 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {status === "loading" ? "Processing..." : "Unlock"}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
