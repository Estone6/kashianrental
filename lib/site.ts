export const WHATSAPP_BOOKING_NUMBER = "918808884110" as const; // wa.me format (no +)

export const BUSINESS = {
  name: "KASHIAN RENTAL",
  shortName: "KR",
  primaryService: "Car & Bike Self Drive Rental in Varanasi",
  city: "Varanasi",
  region: "Uttar Pradesh",
  country: "India",
  addressLine:
    "Mandaw Tiraha, 34 Vahini P.A.C, South Gate Bhullanpur, Varanasi 221108",
  mapLat: 25.28751,
  mapLon: 82.942678,
  email: "booking@kashiancarrental.in",
  phoneDisplay: "+91 88088 88411",
  instagram: "kashianrentalvns_5888",
} as const;

export const SITE = {
  title: "KASHIAN RENTAL (KR)",
  description:
    "Premium car & bike self drive rental in Varanasi with airport delivery, daily & monthly plans, and verified vehicles. Book instantly on WhatsApp.",
  locale: "en_IN",
} as const;

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/+$/, "");
  return "http://localhost:3000";
}
