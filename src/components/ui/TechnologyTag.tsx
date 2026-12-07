import { cn } from "@/lib/utils";

interface TechnologyTagProps {
  label: string;
  className?: string;
}

export function TechnologyTag({ label, className }: TechnologyTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-[rgba(148,163,184,0.15)] bg-[#080B12] px-2.5 py-1 font-mono text-xs text-slate-200",
        className
      )}
    >
      {label}
    </span>
  );
}
