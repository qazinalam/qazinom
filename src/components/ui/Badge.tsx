import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent" | "violet" | "success" | "warning" | "subtle";
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default:
    "border-[rgba(148,163,184,0.2)] bg-[#151C2B] text-[#F8FAFC]",
  accent:
    "border-[#38BDF8]/35 bg-[#38BDF8]/10 text-sky-300",
  violet:
    "border-[#8B5CF6]/35 bg-[#8B5CF6]/10 text-violet-300",
  success:
    "border-[#22C55E]/35 bg-[#22C55E]/10 text-emerald-300",
  warning:
    "border-amber-400/35 bg-amber-400/10 text-amber-200",
  subtle:
    "border-[rgba(148,163,184,0.15)] bg-[#0D111B] text-[#94A3B8]",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-tight",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
