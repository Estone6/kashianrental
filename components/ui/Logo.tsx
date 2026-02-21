import Link from "next/link";
import { BUSINESS } from "@/lib/site";

export function Logo(props: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={props.onClick}
      className={`focus-ring flex items-center gap-3 rounded-full px-2 py-1 ${props.className ?? ""}`}
    >
      <span
        className="font-logo text-2xl tracking-[0.2em] text-kcr-gold sm:text-3xl"
        style={{ letterSpacing: "0.25em" }}
      >
        {BUSINESS.shortName}
      </span>
      <span className="hidden text-sm font-semibold tracking-wider text-white/90 sm:block">
        {BUSINESS.name}
      </span>
    </Link>
  );
}
