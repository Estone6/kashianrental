import Link from "next/link";
import { Instagram } from "lucide-react";
import { BUSINESS } from "@/lib/site";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "Cars & Bikes" },
  { href: "/about", label: "About KR" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-kcr-bg">
      <div className="container-px mx-auto grid max-w-6xl gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold text-white">
            {BUSINESS.name}{" "}
            <span className="text-kcr-gold">({BUSINESS.shortName})</span>
          </p>
          <p className="mt-3 text-sm leading-6 text-white/70">
            Premium <strong>car & bike self drive rental in Varanasi</strong> with
            clean, sanitized vehicles, transparent pricing, and quick WhatsApp
            booking.
          </p>
          <p className="mt-3 text-sm leading-6 text-white/70">
            {BUSINESS.addressLine}
          </p>
          <a
            href={`https://instagram.com/${BUSINESS.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm text-white/70 hover:text-kcr-gold"
          >
            <Instagram className="h-4 w-4" />
            @{BUSINESS.instagram}
          </a>
        </div>

        <div>
          <p className="text-sm font-semibold text-white/90">Quick links</p>
          <ul className="mt-3 space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-white/70 hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white/90">Service areas</p>
          <p className="mt-3 text-sm leading-6 text-white/70">
            Varanasi • Babatpur Airport (VNS) • BHU • Lanka • Cantt • Assi Ghat
            • Sarnath • Dashashwamedh Ghat
          </p>
          <p className="mt-4 text-xs text-white/50">
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
