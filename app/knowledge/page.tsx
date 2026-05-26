import type { Metadata } from "next";
import { KnowledgeBase } from "@/components/knowledge/KnowledgeBase";

export const metadata: Metadata = {
  title: "Knowledge",
  description:
    "Documentation, tutorials, and release notes for the digital marketing arsenal. Searchable knowledge base with video guides.",
  alternates: { canonical: "/knowledge" },
};

export default function KnowledgePage() {
  return <KnowledgeBase />;
}
