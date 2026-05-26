import type { Tool } from "./tools";

export function parseCost(tool: Tool): number | null {
  const raw = tool.cost;
  if (raw === "FREE") return 0;
  const match = raw.match(/^(\d+)\s*CR/);
  if (match) return Number(match[1]);
  return null;
}
