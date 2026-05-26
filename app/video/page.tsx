import type { Metadata } from "next";
import { VideoStudio } from "@/components/video/VideoStudio";

export const metadata: Metadata = {
  title: "Video Studio",
  description:
    "Browser-based video editing suite: trim, cut, merge, templates, screen recording, and multi-format export.",
  alternates: { canonical: "/video" },
};

export default function VideoPage() {
  return <VideoStudio />;
}
