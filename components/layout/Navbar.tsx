"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { Menu, X } from "lucide-react";
import { BUSINESS } from "@/lib/site";
import { cn } from "../utils/cn";
import { Button } from "../ui/Button";
import { Logo } from "../ui/Logo";
import { createWhatsAppLink } from "@/lib/whatsapp";

const links = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "Cars" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const bookHref = useMemo(() => {
    return createWhatsAppLink(
      [
        `Hello ${BUSINESS.name} (${BUSINESS.shortName}),`,
        "",
        "I want to book a self drive car/bike in Varanasi. Please share availability and pricing.",
      ].join("\n"),
    );
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-kcr-bg/80 backdrop-blur">
      <div className="container-px mx-auto flex h-16 max-w-6xl items-center justify-between">
        <Logo onClick={() => setOpen(false)} />

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "focus-ring rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                pathname === l.href
                  ? "bg-white/10 text-white"
                  : "text-white/70 hover:text-white hover:bg-white/5",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={bookHref}
            target="_blank"
            rel="noreferrer"
          >
            <Button
              variant="primary"
              className="px-4 py-2"
            >
              Book on WhatsApp
            </Button>
          </a>
        </div>

        <button
          type="button"
          className="focus-ring inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-2 text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-kcr-bg md:hidden">
          <div className="container-px mx-auto max-w-6xl py-4">
            <div className="flex flex-col gap-2">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "focus-ring rounded-2xl px-4 py-3 text-sm font-semibold",
                    pathname === l.href
                      ? "bg-white/10 text-white"
                      : "bg-white/5 text-white/80",
                  )}
                >
                  {l.label}
                </Link>
              ))}
              <a
                href={bookHref}
                target="_blank"
                rel="noreferrer"
              >
                <Button className="w-full">Book Car / Bike</Button>
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
