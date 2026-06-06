import * as React from "react";

import { cn } from "@/lib/utils";

function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex items-center rounded-full bg-stone-100 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-stone-600",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
