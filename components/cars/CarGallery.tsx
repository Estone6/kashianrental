"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { cn } from "../utils/cn";

export function CarGallery(props: { images: string[]; alt: string }) {
  const images = useMemo(() => props.images.filter(Boolean), [props.images]);
  const [active, setActive] = useState(0);
  const activeSrc = images[active] ?? images[0];

  if (!activeSrc) return null;

  return (
    <div className="grid gap-4">
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-white/5">
        <Image
          src={activeSrc}
          alt={props.alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
      </div>

      {images.length > 1 ? (
        <div className="grid grid-cols-4 gap-3">
          {images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActive(idx)}
              className={cn(
                "focus-ring relative aspect-[16/10] overflow-hidden rounded-2xl border bg-white/5",
                idx === active ? "border-kcr-gold/50" : "border-white/10",
              )}
              aria-label={`View image ${idx + 1}`}
            >
              <Image
                src={src}
                alt={`${props.alt} thumbnail ${idx + 1}`}
                fill
                className="object-cover"
                sizes="25vw"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
