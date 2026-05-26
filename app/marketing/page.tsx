import type { Metadata } from "next";
import { MarketingSuite } from "@/components/marketing/MarketingSuite";

export const metadata: Metadata = {
  title: "Marketing Suite",
  description:
    "Social media scheduling, email campaigns, and analytics dashboards. Deploy and measure multi-channel marketing campaigns.",
  alternates: { canonical: "/marketing" },
};

export default function MarketingPage() {
  return <MarketingSuite />;
}
