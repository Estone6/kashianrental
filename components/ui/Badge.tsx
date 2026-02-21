import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export function Badge(props: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-kcr-gold/30 bg-kcr-gold/10 px-3 py-1 text-xs font-semibold text-kcr-gold",
        props.className,
      )}
    >
      {props.children}
    </span>
  );
}
