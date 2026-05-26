import type { Metadata } from "next";
import { SeoToolkitPage } from "@/components/seo-tools/SeoToolkitPage";

export const metadata: Metadata = {
  title: "SEO Tools",
  description:
    "Full suite of SEO tools: keyword research, technical audits, schema generation, rank tracking, and AI-powered optimization.",
  alternates: { canonical: "/seo-tools" },
};

export default function SeoToolsPage() {
  return <SeoToolkitPage />;
}
