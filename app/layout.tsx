import type { Metadata } from "next";
import { Inter, Playfair_Display, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { buildMetadata, carRentalJsonLd, localBusinessJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-logo",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Car & Bike Self Drive Rental in Varanasi | KR – Kashian Rental",
    description: SITE.description,
    path: "/",
    keywords: [
      "self drive car rental in varanasi",
      "self drive car in varanasi",
      "rent a car in varanasi self drive",
      "best self drive car rental varanasi",
      "cheap self drive car varanasi",
      "self drive car at varanasi airport",
      "monthly self drive car rental varanasi",
      "car rental in varanasi",
      "airport taxi varanasi",
      "outstation taxi varanasi",
      "innova self drive varanasi",
      "swift self drive varanasi",
      "luxury self drive car varanasi",
    ],
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className="bg-kcr-bg"
    >
      <body
        className={`${inter.variable} ${playfair.variable} ${bebasNeue.variable}`}
      >
        <Script
          id="kcr-jsonld-localbusiness"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd()),
          }}
        />
        <Script
          id="kcr-jsonld-carrental"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(carRentalJsonLd()),
          }}
        />

        <div className="min-h-dvh bg-gold-glow">
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloatingButton />
        </div>
      </body>
    </html>
  );
}
