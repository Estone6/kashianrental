import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "../utils/cn";

export function Label(props: {
  htmlFor: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label
      htmlFor={props.htmlFor}
      className={cn("text-xs font-semibold text-white/80", props.className)}
    >
      {props.children}
    </label>
  );
}

const controlBase =
  "focus-ring w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40";

export function Input(
  props: InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean },
) {
  const { className, hasError, ...rest } = props;
  return (
    <input
      {...rest}
      className={cn(
        controlBase,
        hasError ? "border-red-500/40 ring-red-500/30" : "",
        className,
      )}
    />
  );
}

export function Select(
  props: SelectHTMLAttributes<HTMLSelectElement> & { hasError?: boolean },
) {
  const { className, hasError, children, ...rest } = props;
  return (
    <select
      {...rest}
      className={cn(
        controlBase,
        "appearance-none pr-10",
        hasError ? "border-red-500/40 ring-red-500/30" : "",
        className,
      )}
    >
      {children}
    </select>
  );
}

export function Textarea(
  props: TextareaHTMLAttributes<HTMLTextAreaElement> & {
    hasError?: boolean;
  },
) {
  const { className, hasError, ...rest } = props;
  return (
    <textarea
      {...rest}
      className={cn(
        controlBase,
        "min-h-[110px] resize-y",
        hasError ? "border-red-500/40 ring-red-500/30" : "",
        className,
      )}
    />
  );
}

export function FieldError(props: { children?: ReactNode }) {
  if (!props.children) return null;
  return <p className="mt-1 text-xs text-red-300">{props.children}</p>;
}
