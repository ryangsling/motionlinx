"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function KeyboardHints() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 6000);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none fixed bottom-4 right-4 z-30 hidden items-center gap-2 rounded-full border border-white/10 bg-bg-header/80 px-3 py-1.5 backdrop-blur md:flex"
        >
          <kbd className="flex h-5 min-w-5 items-center justify-center rounded border border-white/15 bg-white/[0.05] px-1 font-mono text-[10px] text-ink-primary">
            Q
          </kbd>
          <kbd className="flex h-5 min-w-5 items-center justify-center rounded border border-white/15 bg-white/[0.05] px-1 font-mono text-[10px] text-ink-primary">
            E
          </kbd>
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
            cycle tabs
          </span>
          <span className="mx-1 h-3 w-px bg-white/10" />
          <kbd className="flex h-5 min-w-5 items-center justify-center rounded border border-white/15 bg-white/[0.05] px-1 font-mono text-[10px] text-ink-primary">
            Esc
          </kbd>
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
            close
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
