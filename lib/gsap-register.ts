"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

export function registerGsapPlugins() {
  if (typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, TextPlugin);
}
