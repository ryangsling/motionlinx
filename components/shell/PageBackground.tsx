"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";
import { findTab } from "@/lib/tabs";

export function PageBackground() {
  const pathname = usePathname();
  const tab = useMemo(() => findTab(pathname), [pathname]);
  const isDark = tab.mode === "dark";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={tab.mode}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: "easeInOut" }}
          className={`absolute inset-0 ${
            isDark ? "tech-grid-dark" : "tech-grid-light"
          }`}
        >
          {isDark ? (
            <>
              <div className="hero-fog absolute inset-0 animate-fog-drift" />
              <div
                className="absolute inset-0 opacity-[0.025]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
                  backgroundSize: "3px 3px",
                }}
              />
            </>
          ) : (
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(0,0,0,0.4) 1px, transparent 1px)",
                backgroundSize: "4px 4px",
              }}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
