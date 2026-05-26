import type { Metadata } from "next";
import { StoreBanner } from "@/components/home/StoreBanner";
import { FeaturedBundles } from "@/components/home/FeaturedBundles";
import { StoreCatalog } from "@/components/home/StoreCatalog";

export const metadata: Metadata = {
  title: "Store — Digital Marketing Arsenal",
  description:
    "Browse the full Motionlinx arsenal: SEO tools, marketing suite, and video editing studio. Unlock tools, manage subscriptions, and deploy campaigns.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="relative w-full">
      <StoreBanner />
      <FeaturedBundles />
      <StoreCatalog />
    </div>
  );
}
