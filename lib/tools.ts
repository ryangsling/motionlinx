export type ToolStatus = "Stable" | "Beta" | "WIP" | "New";

export type ToolCategoryId = "local" | "web" | "ai-seo" | "content" | "marketing" | "video";

export type ToolIconKey =
  | "search"
  | "sparkles"
  | "map-pin"
  | "map"
  | "file-text"
  | "file-json"
  | "file-spreadsheet"
  | "list-checks"
  | "shield-alert"
  | "shield-check"
  | "git-branch"
  | "link-2"
  | "bar-chart"
  | "wand"
  | "pen-tool"
  | "mail"
  | "smartphone"
  | "clapperboard"
  | "layout"
  | "monitor"
  | "folder";

export interface ToolCategory {
  id: ToolCategoryId | "all";
  label: string;
  sublabel: string;
}

export interface Tool {
  id: string;
  category: ToolCategoryId;
  name: string;
  description: string;
  iconKey: ToolIconKey;
  status: ToolStatus;
  recommended?: boolean;
  highlight?: { label: string; tone: "amber" | "green" | "cyan" | "muted" };
  cost: string;
  route?: string;
}

export const CATEGORIES: ToolCategory[] = [
  { id: "all", label: "View All Tools", sublabel: "// FULL CATALOG" },
  { id: "local", label: "Local Business", sublabel: "// PRESENCE" },
  { id: "web", label: "Web Search", sublabel: "// SERP" },
  { id: "ai-seo", label: "AI SEO", sublabel: "// GOVERNANCE" },
  { id: "content", label: "Content", sublabel: "// PUBLISHING" },
  { id: "marketing", label: "Marketing", sublabel: "// CAMPAIGNS" },
  { id: "video", label: "Video Studio", sublabel: "// EDIT BAY" },
];

export const TOOLS: Tool[] = [
  // ── Local Business ─────────────────────────────────────────────────────
  {
    id: "local-research",
    category: "local",
    name: "Keyword Research",
    description: "Intent-tagged opportunity discovery, geo-targeted.",
    iconKey: "search",
    status: "Stable",
    recommended: true,
    highlight: { label: "RECOMMENDED", tone: "green" },
    cost: "2 CR",
    route: "/local-business/keyword",
  },
  {
    id: "google-business-audit",
    category: "local",
    name: "Analyse Google Business",
    description: "Audit a GBP listing against optimization checks.",
    iconKey: "sparkles",
    status: "Beta",
    highlight: { label: "POPULAR", tone: "amber" },
    cost: "4 CR",
    route: "/local-business/google-business-audit",
  },
  {
    id: "google-business-compare",
    category: "local",
    name: "Compare Google Business",
    description: "Side-by-side GBP comparison against competitors.",
    iconKey: "sparkles",
    status: "Beta",
    cost: "6 CR",
    route: "/local-business/google-business-compare",
  },
  {
    id: "heatmap",
    category: "local",
    name: "Google Business Heatmap",
    description: "Local pack ranking density grid.",
    iconKey: "map-pin",
    status: "WIP",
    cost: "8 CR",
    route: "/local-business/heatmap",
  },
  {
    id: "citations",
    category: "local",
    name: "Business Citations",
    description: "Discover citation gaps across local directories.",
    iconKey: "file-text",
    status: "WIP",
    cost: "12 CR",
    route: "/local-business/citations",
  },

  // ── Web Search ─────────────────────────────────────────────────────────
  {
    id: "site-marker",
    category: "web",
    name: "Site Marker",
    description: "Annotate live sites for stakeholder review.",
    iconKey: "map-pin",
    status: "New",
    highlight: { label: "NEW", tone: "cyan" },
    cost: "FREE",
    route: "/web-search/site-marker",
  },
  {
    id: "map-element",
    category: "web",
    name: "Map Element",
    description: "Inspect on-page elements at scale.",
    iconKey: "map",
    status: "New",
    highlight: { label: "NEW", tone: "cyan" },
    cost: "FREE",
    route: "/web-search/map-element",
  },
  {
    id: "schema-generator",
    category: "web",
    name: "Schema Generator",
    description: "Generate, validate, and ship JSON-LD schema.",
    iconKey: "file-json",
    status: "Stable",
    recommended: true,
    highlight: { label: "RECOMMENDED", tone: "green" },
    cost: "1 CR",
    route: "/web-search/schema-generator",
  },
  {
    id: "technical-audit",
    category: "web",
    name: "Technical Audit",
    description: "Crawl, render, index diagnostics with severity scoring.",
    iconKey: "shield-alert",
    status: "Beta",
    cost: "10 CR",
    route: "/web-search/technical-audit",
  },
  {
    id: "bulk-index",
    category: "web",
    name: "Bulk Index Checker",
    description: "Verify indexation across thousands of URLs.",
    iconKey: "list-checks",
    status: "Stable",
    cost: "3 CR / 1K",
    route: "/web-search/bulk-index-checker",
  },
  {
    id: "bulk-http",
    category: "web",
    name: "Bulk HTTP Checker",
    description: "Status-code sweep across a URL list.",
    iconKey: "link-2",
    status: "Beta",
    cost: "1 CR / 1K",
    route: "/web-search/bulk-http-checker",
  },
  {
    id: "site-tree",
    category: "web",
    name: "Site Tree Generator",
    description: "Render an interactive site architecture map.",
    iconKey: "git-branch",
    status: "Beta",
    cost: "4 CR",
    route: "/web-search/site-tree",
  },

  // ── AI SEO ─────────────────────────────────────────────────────────────
  {
    id: "ai-keyword-data",
    category: "ai-seo",
    name: "AI Keyword Data",
    description: "AI-search volume, intent, and trend forecasting.",
    iconKey: "bar-chart",
    status: "Beta",
    highlight: { label: "POPULAR", tone: "amber" },
    cost: "2 CR",
    route: "/ai-seo/keyword-data",
  },
  {
    id: "ai-optimization",
    category: "ai-seo",
    name: "AI Optimization",
    description: "Tune pages for AI-overview surfaces.",
    iconKey: "wand",
    status: "Beta",
    cost: "6 CR",
    route: "/ai-seo/ai-optimization",
  },
  {
    id: "crawler-access",
    category: "ai-seo",
    name: "Crawler Access Checker",
    description: "Verify which bots can reach your content.",
    iconKey: "shield-check",
    status: "Stable",
    cost: "FREE",
    route: "/ai-seo/crawler-access-checker",
  },
  {
    id: "llms-validator",
    category: "ai-seo",
    name: "LLMS Validator & Generator",
    description: "Build and validate llms.txt manifests.",
    iconKey: "file-spreadsheet",
    status: "Stable",
    cost: "FREE",
    route: "/ai-seo/llms-validator",
  },
  {
    id: "answer-ai",
    category: "ai-seo",
    name: "Answer the AI",
    description: "Probe how LLMs answer your brand queries.",
    iconKey: "shield-check",
    status: "Beta",
    cost: "3 CR",
    route: "/ai-seo/answer-ai",
  },

  // ── Content ────────────────────────────────────────────────────────────
  {
    id: "beyond-intent",
    category: "content",
    name: "Generate Beyond Intent",
    description: "Outline content beyond surface-intent matches.",
    iconKey: "sparkles",
    status: "New",
    highlight: { label: "NEW", tone: "cyan" },
    cost: "5 CR",
    route: "/content/beyond-intent",
  },
  {
    id: "press-release",
    category: "content",
    name: "Generate Press Release",
    description: "Boilerplate-free press releases on brief.",
    iconKey: "file-text",
    status: "Stable",
    cost: "4 CR",
    route: "/content/press-release",
  },
  {
    id: "blog-post",
    category: "content",
    name: "Create Blog Post",
    description: "Long-form draft from a topic + intent brief.",
    iconKey: "pen-tool",
    status: "Stable",
    recommended: true,
    highlight: { label: "RECOMMENDED", tone: "green" },
    cost: "6 CR",
    route: "/content/blog-post",
  },

  // ── Marketing ──────────────────────────────────────────────────────────
  {
    id: "social-scheduler",
    category: "marketing",
    name: "Social Scheduler",
    description: "Auto-post across platforms with AI captions.",
    iconKey: "smartphone",
    status: "Beta",
    highlight: { label: "POPULAR", tone: "amber" },
    cost: "4 CR",
  },
  {
    id: "email-builder",
    category: "marketing",
    name: "Email Campaign Builder",
    description: "Drag-drop email editor with templates.",
    iconKey: "mail",
    status: "Stable",
    recommended: true,
    highlight: { label: "RECOMMENDED", tone: "green" },
    cost: "3 CR",
  },
  {
    id: "analytics-dashboard",
    category: "marketing",
    name: "Analytics Dashboard",
    description: "Traffic, conversions, ROI in one view.",
    iconKey: "bar-chart",
    status: "Stable",
    cost: "6 CR",
  },
  {
    id: "seo-audit-reporter",
    category: "marketing",
    name: "SEO Audit Reporter",
    description: "Generate PDF audit reports from live data.",
    iconKey: "file-text",
    status: "Beta",
    cost: "5 CR",
  },
  {
    id: "keyword-tracker",
    category: "marketing",
    name: "Keyword Rank Tracker",
    description: "Daily SERP position monitoring with alerts.",
    iconKey: "search",
    status: "Stable",
    highlight: { label: "NEW", tone: "cyan" },
    cost: "3 CR",
  },

  // ── Video Studio ───────────────────────────────────────────────────────
  {
    id: "video-editor",
    category: "video",
    name: "Video Editor",
    description: "Browser-based trim, cut, merge, and composite.",
    iconKey: "clapperboard",
    status: "Beta",
    highlight: { label: "NEW", tone: "cyan" },
    cost: "8 CR",
  },
  {
    id: "template-studio",
    category: "video",
    name: "Template Studio",
    description: "Pre-built intro, outro, and animation templates.",
    iconKey: "layout",
    status: "Stable",
    cost: "4 CR",
  },
  {
    id: "export-manager",
    category: "video",
    name: "Export Manager",
    description: "Queue exports in any format and quality.",
    iconKey: "folder",
    status: "Stable",
    cost: "2 CR",
  },
  {
    id: "project-library",
    category: "video",
    name: "Project Library",
    description: "Browse, search, and organize video projects.",
    iconKey: "folder",
    status: "Stable",
    cost: "FREE",
  },
  {
    id: "screen-recorder",
    category: "video",
    name: "Screen Recorder",
    description: "Capture browser tab, window, or full screen.",
    iconKey: "monitor",
    status: "New",
    highlight: { label: "NEW", tone: "cyan" },
    cost: "FREE",
  },
];

export function toolsForCategory(catId: ToolCategory["id"]): Tool[] {
  if (catId === "all") return TOOLS;
  return TOOLS.filter((t) => t.category === catId);
}

export function countForCategory(catId: ToolCategory["id"]): number {
  return toolsForCategory(catId).length;
}
