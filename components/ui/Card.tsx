import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export function Card(props: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-kcr-surface/70 shadow-soft backdrop-blur",
        props.className,
      )}
    >
      {props.children}
    </div>
  );
}
