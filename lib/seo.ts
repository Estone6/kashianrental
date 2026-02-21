import type { Metadata } from "next";
import { BUSINESS, getSiteUrl, SITE } from "./site";

export function absoluteUrl(path: string) {
  const base = getSiteUrl();
  return `${base}${path.startsWith("/") ? "" : "/"}${path}`;
}

export function buildMetadata(input: {
  title: string;
  description: string;
  path: string;
  keywords: string[];
}): Metadata {
  const canonical = absoluteUrl(input.path);
  return {
    metadataBase: new URL(getSiteUrl()),
    title: input.title,
    description: input.description,
    keywords: input.keywords,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      url: canonical,
      siteName: SITE.title,
      title: input.title,
      description: input.description,
      images: [{ url: absoluteUrl("/og.svg"), width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [absoluteUrl("/og.svg")],
    },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    alternateName: BUSINESS.shortName,
    description: SITE.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    areaServed: `${BUSINESS.city}, ${BUSINESS.region}, ${BUSINESS.country}`,
    serviceType: [
      "Self drive car rental",
      "Self drive bike rental",
      "Car rental",
      "Bike rental",
      "Airport pickup",
      "Outstation trips",
      "Wedding car rental",
      "Chauffeur-driven car rental",
    ],
    url: getSiteUrl(),
  };
}

export function carRentalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CarRental",
    name: `${BUSINESS.shortName} – ${BUSINESS.primaryService}`,
    url: getSiteUrl(),
    areaServed: `${BUSINESS.city}, ${BUSINESS.region}, ${BUSINESS.country}`,
  };
}

