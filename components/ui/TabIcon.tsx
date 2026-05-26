import { Megaphone, House, Search, Clapperboard, BookOpen, type LucideIcon } from "lucide-react";
import type { TabDef } from "@/lib/tabs";

const ICONS: Record<TabDef["iconKey"], LucideIcon> = {
  home: House,
  megaphone: Megaphone,
  search: Search,
  video: Clapperboard,
  book: BookOpen,
};

interface TabIconProps {
  iconKey: TabDef["iconKey"];
  className?: string;
}

export function TabIcon({ iconKey, className }: TabIconProps) {
  const Cmp = ICONS[iconKey];
  return <Cmp className={className} strokeWidth={1.6} />;
}
