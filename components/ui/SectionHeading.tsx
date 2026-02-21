import { cn } from "../utils/cn";

export function SectionHeading(props: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const align = props.align ?? "left";
  return (
    <div
      className={cn(
        align === "center" ? "text-center" : "text-left",
        props.className,
      )}
    >
      {props.eyebrow ? (
        <p className="text-xs font-semibold tracking-widest text-kcr-gold/90">
          {props.eyebrow.toUpperCase()}
        </p>
      ) : null}
      <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {props.title}
      </h2>
      {props.description ? (
        <p className="mt-3 text-sm leading-6 text-white/70 sm:text-base">
          {props.description}
        </p>
      ) : null}
    </div>
  );
}
