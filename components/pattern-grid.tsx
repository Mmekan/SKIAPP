"use client";

import { cn } from "@/lib/utils";

export function PatternGrid({
  value,
  onChange,
  helperText = "Trace your pattern, cell by cell.",
}: {
  value: number[];
  onChange: (next: number[]) => void;
  helperText?: string;
}) {
  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => {
          const order = value.indexOf(n);
          const active = order !== -1;

          return (
            <button
              key={n}
              type="button"
              aria-label={`Cell ${n}`}
              aria-pressed={active}
              onClick={() => !active && onChange([...value, n])}
              className={cn(
                "relative aspect-square rounded-[calc(var(--radius)/2)] border transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-foreground/40",
              )}
            >
              {active && (
                <span className="absolute left-1.5 top-1 text-[9px]">{order + 1}</span>
              )}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs opacity-70">{helperText}</p>
      <button
        type="button"
        onClick={() => onChange([])}
        className="mt-2 w-full text-xs underline opacity-70 transition hover:opacity-100"
      >
        Clear pattern
      </button>
    </div>
  );
}
