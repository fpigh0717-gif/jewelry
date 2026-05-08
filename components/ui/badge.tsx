import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-gold-300/40 bg-gold-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700 dark:bg-gold-300/10 dark:text-gold-100",
        className
      )}
      {...props}
    />
  );
}
