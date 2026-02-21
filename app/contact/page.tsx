import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { WhatsAppContactForm } from "@/components/forms/WhatsAppContactForm";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact KR – Car & Bike Self Drive Rental in Varanasi",
  description:
    "Contact KR for car & bike self drive rental in Varanasi. Book instantly on WhatsApp for airport delivery, outstation trips, and monthly rental.",
  path: "/contact",
  keywords: [
    "contact self drive car rental in varanasi",
    "car rental in varanasi",
    "self drive car at varanasi airport",
    "airport taxi varanasi",
    "outstation taxi varanasi",
  ],
});

export default function ContactPage() {
  return (
    <section className="container-px mx-auto max-w-6xl py-14">
      <FadeIn>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Contact KR
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
          For the fastest response, book on WhatsApp. We specialize in{" "}
          <strong>self drive car rental in Varanasi</strong> with airport
          delivery, outstation trips, and monthly rental.
        </p>
      </FadeIn>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <FadeIn>
          <WhatsAppContactForm title="Book / Enquire on WhatsApp" />
        </FadeIn>

        <FadeIn delay={0.05}>
          <Card className="p-6">
            <SectionHeading
              eyebrow="Details"
              title="Reach us"
              description="We operate across Varanasi with quick coordination for pickup and drop."
            />

            <div className="mt-6 grid gap-3 text-sm">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <Phone className="mt-0.5 h-5 w-5 text-kcr-gold" />
                <div>
                  <p className="font-semibold text-white">Phone</p>
                  <p className="mt-1 text-white/70">{BUSINESS.phoneDisplay}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <Mail className="mt-0.5 h-5 w-5 text-kcr-gold" />
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <p className="mt-1 text-white/70">{BUSINESS.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <MapPin className="mt-0.5 h-5 w-5 text-kcr-gold" />
                <div>
                  <p className="font-semibold text-white">Address</p>
                  <p className="mt-1 text-white/70">{BUSINESS.addressLine}</p>
                </div>
              </div>
            </div>
          </Card>
        </FadeIn>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <FadeIn>
          <Card className="overflow-hidden p-0">
            <div className="p-6">
              <SectionHeading
                eyebrow="Map"
                title="Varanasi, Uttar Pradesh"
                description="We coordinate delivery across major pickup points including VNS airport, Cantt, BHU, Lanka, and the Ghats."
              />
            </div>
            <div className="aspect-[16/10] w-full border-t border-white/10">
              <iframe
                title="KR office location"
                src={`https://www.google.com/maps?q=${BUSINESS.mapLat},${BUSINESS.mapLon}&output=embed`}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.05}>
          <Card className="p-6">
            <SectionHeading
              eyebrow="Service areas"
              title="Where we deliver in Varanasi"
              description="Common delivery/pickup points for self drive car rental."
            />
            <ul className="mt-5 grid grid-cols-2 gap-3 text-sm text-white/70">
              {[
                "Babatpur Airport (VNS)",
                "Varanasi Cantt",
                "BHU",
                "Lanka",
                "Assi Ghat",
                "Dashashwamedh Ghat",
                "Godowlia",
                "Sarnath",
                "Sigra",
                "Rathyatra",
              ].map((x) => (
                <li
                  key={x}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  {x}
                </li>
              ))}
            </ul>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
