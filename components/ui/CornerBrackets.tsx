import { cn } from "@/lib/cn";

interface CornerBracketsProps {
  className?: string;
  color?: string;
  size?: number;
  /** strokeWidth multiplier — default 1.25 */
  strokeWidth?: number;
}

export function CornerBrackets({
  className,
  color = "currentColor",
  size = 10,
  strokeWidth: sw,
}: CornerBracketsProps) {
  const stroke = sw ?? (size <= 8 ? 0.8 : size <= 14 ? 1.25 : 1.6);
  return (
    <div className={cn("pointer-events-none absolute inset-0", className)}>
      {/* top-left */}
      <svg aria-hidden="true" className="absolute left-0 top-0" width={size} height={size}>
        <path d={`M 0 ${size} L 0 0 L ${size} 0`} stroke={color} strokeWidth={stroke} fill="none" />
      </svg>
      {/* top-right */}
      <svg aria-hidden="true" className="absolute right-0 top-0" width={size} height={size}>
        <path d={`M 0 0 L ${size} 0 L ${size} ${size}`} stroke={color} strokeWidth={stroke} fill="none" />
      </svg>
      {/* bottom-left */}
      <svg aria-hidden="true" className="absolute left-0 bottom-0" width={size} height={size}>
        <path d={`M 0 0 L 0 ${size} L ${size} ${size}`} stroke={color} strokeWidth={stroke} fill="none" />
      </svg>
      {/* bottom-right */}
      <svg aria-hidden="true" className="absolute right-0 bottom-0" width={size} height={size}>
        <path d={`M 0 ${size} L ${size} ${size} L ${size} 0`} stroke={color} strokeWidth={stroke} fill="none" />
      </svg>
    </div>
  );
}
