export type TabMode = "dark" | "light";

export interface TabDef {
  id: string;
  href: string;
  label: string;
  sublabel?: string;
  iconKey: "home" | "search" | "megaphone" | "video" | "book";
  mode: TabMode;
  hasNew?: boolean;
}

export const TABS: TabDef[] = [
  { id: "store", href: "/", label: "Store", sublabel: "// Arsenal", iconKey: "home", mode: "dark" },
  { id: "seo-tools", href: "/seo-tools", label: "SEO Tools", sublabel: "// Suite", iconKey: "search", mode: "dark", hasNew: true },
  { id: "marketing", href: "/marketing", label: "Marketing", sublabel: "// Campaigns", iconKey: "megaphone", mode: "light" },
  { id: "video", href: "/video", label: "Video Studio", sublabel: "// Edit Bay", iconKey: "video", mode: "dark", hasNew: true },
  { id: "knowledge", href: "/knowledge", label: "Knowledge", sublabel: "// Docs", iconKey: "book", mode: "light" },
];

export function findTab(pathname: string): TabDef {
  const normalized = pathname.split("?")[0].split("#")[0];
  if (normalized === "/" || normalized === "") return TABS[0];
  const match = TABS.find((t) => t.href !== "/" && normalized.startsWith(t.href));
  return match ?? TABS[0];
}

export function tabIndex(id: string): number {
  return Math.max(
    0,
    TABS.findIndex((t) => t.id === id),
  );
}
