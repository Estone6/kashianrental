"use client";

import { MessageCircle } from "lucide-react";
import { createWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppFloatingButton() {
  const href = createWhatsAppLink(
    [
      "Hello KASHIAN RENTAL (KR),",
      "",
      "I want to book a self drive car/bike in Varanasi. Please share availability and pricing.",
    ].join("\n"),
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="focus-ring fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-kcr-gold/35 bg-kcr-surface/90 px-4 py-3 text-sm font-semibold text-white shadow-gold backdrop-blur hover:bg-kcr-surface"
      aria-label="Book on WhatsApp"
    >
      <MessageCircle className="h-5 w-5 text-kcr-gold" />
      WhatsApp
    </a>
  );
}
