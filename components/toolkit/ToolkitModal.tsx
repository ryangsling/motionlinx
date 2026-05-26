"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { TechLabel } from "@/components/ui/TechLabel";
import { LoginForm } from "./LoginForm";
import { modalOverlay, modalPanel } from "@/lib/animations";
import type { Tool } from "@/lib/tools";

interface ToolkitModalProps {
  tool: Tool | null;
  onClose: () => void;
}

const TOOLKIT_URL =
  process.env.NEXT_PUBLIC_TOOLKIT_URL ?? "http://localhost:6702";

function iframeSrcFor(tool: Tool): string {
  if (!tool.route) return TOOLKIT_URL;
  return `${TOOLKIT_URL.replace(/\/$/, "")}${tool.route}`;
}

export function ToolkitModal({ tool, onClose }: ToolkitModalProps) {
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    if (!tool) {
      // Reset on close so a re-open of any tool starts at the login screen.
      const t = setTimeout(() => setAuthenticated(false), 220);
      return () => clearTimeout(t);
    }
  }, [tool]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && tool) {
        e.preventDefault();
        onClose();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tool, onClose]);

  useEffect(() => {
    if (tool) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [tool]);

  return (
    <AnimatePresence>
      {tool ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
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
            aria-label={`${tool.name} toolkit modal`}
            className="relative flex h-[85vh] w-[85vw] max-w-[1400px] flex-col overflow-hidden border border-white/10 bg-bg-base shadow-[0_0_60px_rgba(0,0,0,0.6)]"
          >
            <CornerBrackets className="text-accent-yellow/60" size={14} />

            <header className="flex h-14 items-center justify-between border-b border-white/10 bg-bg-header px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center border border-accent-yellow/50 bg-accent-yellow/10">
                  <span className="h-2 w-2 bg-accent-yellow" />
                </span>
                <div className="flex flex-col leading-none">
                  <TechLabel tone="accent">// TOOLKIT MODULE</TechLabel>
                  <h2 className="mt-1 text-[14px] font-medium tracking-wide">
                    {tool.name}
                  </h2>
                </div>
                <span className="ml-3 flex h-6 items-center rounded-sm bg-white/[0.06] px-2 font-mono text-[10px] uppercase tracking-widest text-ink-secondary">
                  {tool.status}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="hidden items-center gap-2 md:flex">
                  <span className="h-2 w-2 rounded-full bg-accent-green shadow-[0_0_6px_rgba(74,222,128,0.7)]" />
                  <TechLabel tone="secondary">
                    {authenticated ? "SESSION LIVE" : "AWAITING AUTH"}
                  </TechLabel>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close toolkit"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ink-secondary transition-colors hover:border-white/20 hover:text-ink-primary"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </header>

            <div className="relative flex-1 overflow-hidden bg-bg-base">
              <AnimatePresence mode="wait">
                {!authenticated ? (
                  <motion.div
                    key="login"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="flex h-full w-full items-center justify-center px-6 py-10"
                  >
                    <LoginForm
                      toolName={tool.name}
                      onAuthenticated={() => setAuthenticated(true)}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="frame"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="flex h-full w-full flex-col"
                  >
                    <div className="flex items-center justify-between border-b border-white/5 bg-bg-header/60 px-4 py-2">
                      <TechLabel tone="secondary">
                        // SOURCE: {iframeSrcFor(tool)}
                      </TechLabel>
                      <TechLabel tone="accent">// CONTAINER ISOLATED</TechLabel>
                    </div>
                    <iframe
                      title={`${tool.name} (toolkit container)`}
                      src={iframeSrcFor(tool)}
                      className="h-full w-full flex-1 border-0 bg-white"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
