import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "../utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "focus-ring inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all active:translate-y-px";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-kcr-gold text-black hover:bg-kcr-goldSoft shadow-gold border border-kcr-gold/40",
  secondary:
    "bg-white/5 text-white hover:bg-white/10 border border-white/10 shadow-soft",
  ghost: "text-white/90 hover:text-white hover:bg-white/5",
};

export function Button(props: {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}) {
  const {
    href,
    onClick,
    type = "button",
    variant = "primary",
    className,
  } = props;

  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
      >
        {props.children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
    >
      {props.children}
    </button>
  );
}
