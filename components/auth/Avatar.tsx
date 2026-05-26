import { cn } from "@/lib/cn";

interface AvatarProps {
  name: string;
  uid: string;
  size?: number;
  className?: string;
}

function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0][0]!.toUpperCase();
  return (parts[0][0]! + parts[parts.length - 1]![0]!).toUpperCase();
}

function gradientFor(uid: string): { from: string; to: string; ring: string } {
  // Deterministic hue derived from UID so the same user always sees the same avatar.
  const n = Number.parseInt(uid, 10) || 0;
  const hue = n % 360;
  const hue2 = (hue + 38) % 360;
  return {
    from: `hsl(${hue}, 70%, 48%)`,
    to: `hsl(${hue2}, 65%, 32%)`,
    ring: `hsl(${hue}, 80%, 60%)`,
  };
}

export function Avatar({ name, uid, size = 32, className }: AvatarProps) {
  const initials = initialsFor(name);
  const { from, to, ring } = gradientFor(uid);
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-mono font-semibold text-white",
        className,
      )}
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.4),
        background: `linear-gradient(135deg, ${from}, ${to})`,
        boxShadow: `0 0 0 1px ${ring}40, inset 0 0 0 1px rgba(255,255,255,0.08)`,
      }}
    >
      {initials}
    </span>
  );
}
