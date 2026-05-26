import {
  BarChart3,
  FileJson,
  FileSpreadsheet,
  FileText,
  GitBranch,
  Link2,
  ListChecks,
  Map,
  MapPin,
  PenTool,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wand2,
  Mail,
  Smartphone,
  Clapperboard,
  Layout,
  Monitor,
  Folder,
  type LucideIcon,
} from "lucide-react";
import type { ToolIconKey } from "@/lib/tools";

const ICONS: Record<ToolIconKey, LucideIcon> = {
  search: Search,
  sparkles: Sparkles,
  "map-pin": MapPin,
  map: Map,
  "file-text": FileText,
  "file-json": FileJson,
  "file-spreadsheet": FileSpreadsheet,
  "list-checks": ListChecks,
  "shield-alert": ShieldAlert,
  "shield-check": ShieldCheck,
  "git-branch": GitBranch,
  "link-2": Link2,
  "bar-chart": BarChart3,
  wand: Wand2,
  "pen-tool": PenTool,
  mail: Mail,
  smartphone: Smartphone,
  clapperboard: Clapperboard,
  layout: Layout,
  monitor: Monitor,
  folder: Folder,
};

interface ToolIconProps {
  iconKey: ToolIconKey;
  className?: string;
  strokeWidth?: number;
}

export function ToolIcon({ iconKey, className, strokeWidth = 1.5 }: ToolIconProps) {
  const Cmp = ICONS[iconKey];
  return <Cmp className={className} strokeWidth={strokeWidth} />;
}
