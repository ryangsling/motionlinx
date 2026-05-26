import type { Metadata } from "next";
import { ToolkitGrid } from "@/components/toolkit/ToolkitGrid";
import { LockedPreview } from "@/components/auth/LockedPreview";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "SEO Toolkit",
  description:
    "The Motionlinx SEO toolkit: keyword research, SERP tracking, technical audits, AI optimization, and content generation — modular, containerized, operator-scoped.",
  alternates: { canonical: "/seo-toolkit" },
};

// Read session per-request — the gate must never be cached.
export const dynamic = "force-dynamic";

export default async function SeoToolkitPage() {
  const user = await getCurrentUser();
  return (
    <div className="relative w-full">
      {user ? <ToolkitGrid /> : <LockedPreview />}
    </div>
  );
}
