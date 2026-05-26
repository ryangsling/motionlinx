import Link from "next/link";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { TechLabel } from "@/components/ui/TechLabel";
import { CautionRule } from "@/components/ui/CautionRule";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-10 py-16 text-center">
      <div className="relative flex w-full max-w-xl flex-col items-center gap-6 border border-white/10 bg-bg-panel/60 p-10 backdrop-blur">
        <CornerBrackets className="text-accent-yellow/60" size={12} />
        <TechLabel tone="accent">// ERR-404 / RESOURCE NOT FOUND</TechLabel>
        <h1 className="font-display text-[88px] leading-none text-accent-yellow drop-shadow-[0_0_18px_rgba(245,230,10,0.2)]">
          404
        </h1>
        <p className="max-w-md text-[14px] text-ink-secondary">
          The page you requested is outside this console&apos;s manifest.
        </p>
        <CautionRule label="// RETURN TO INDEX" />
        <Link
          href="/"
          className="inline-flex h-11 items-center bg-accent-yellow px-6 font-mono text-[12px] uppercase tracking-widest text-ink-dark"
        >
          GO HOME
        </Link>
      </div>
    </div>
  );
}
