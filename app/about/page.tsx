import type { Metadata } from "next";
import { FadeIn } from "@/components/motion/FadeIn";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About KR | Best Self Drive Car/Bike Rental in Varanasi",
  description:
    "KR (Kashian Rental) is a trusted car & bike self drive rental in Varanasi offering clean, verified vehicles with transparent pricing and quick WhatsApp booking.",
  path: "/about",
  keywords: [
    "best self drive car rental varanasi",
    "self drive car rental in varanasi",
    "trusted car rental in varanasi",
    "rent a car in varanasi self drive",
    "monthly self drive car rental varanasi",
  ],
});

export default function AboutPage() {
  return (
    <section className="container-px mx-auto max-w-6xl py-14">
      <FadeIn>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          About KASHIAN RENTAL (KR)
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
          KR is built around one simple promise: make{" "}
          <strong>car & bike self drive rental in Varanasi</strong> feel
          premium, reliable, and effortless. From airport delivery at VNS
          (Babatpur) to city pickups near BHU, Cantt, and the Ghats, we focus on
          clean vehicles and fast WhatsApp-based booking.
        </p>
      </FadeIn>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <FadeIn>
          <Card className="p-7">
            <SectionHeading
              eyebrow="Our story"
              title="A premium self drive experience for Varanasi"
              description="We started KR to solve a common problem: inconsistent car condition and unclear policies. Today we operate with a clear checklist—cleanliness, documentation, handover speed, and transparent deposits."
            />
            <p className="mt-5 text-sm leading-6 text-white/70">
              Whether you need a hatchback for lanes near the old city, a sedan
              for business travel, or an SUV for outstation trips from Varanasi,
              our goal stays the same: deliver a comfortable, dependable self
              drive car on time.
            </p>
          </Card>
        </FadeIn>

        <FadeIn delay={0.05}>
          <Card className="p-7">
            <SectionHeading
              eyebrow="Mission"
              title="Make car rental in Varanasi simple, safe, and transparent"
              description="Self drive is our primary service. We also support chauffeur-driven cars, airport pickup, outstation trips, and wedding car rental in Varanasi."
            />
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-white/70">
              <li>Clean and sanitized vehicles before every delivery</li>
              <li>Verified paperwork and clear deposit policy</li>
              <li>Fast coordination for airport and city pickup points</li>
              <li>Customer-first support during the rental window</li>
            </ul>
          </Card>
        </FadeIn>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {[
          {
            title: "Safety commitment",
            desc: "We prioritize vehicle condition checks, basic cleanliness standards, and handover clarity so your trip stays worry-free.",
          },
          {
            title: "Local tourism expertise",
            desc: "Varanasi routes can be tricky—our team shares practical pickup points and timing suggestions for Ghats, Sarnath, and BHU.",
          },
          {
            title: "Premium hygiene",
            desc: "We maintain clean interiors and sanitized touchpoints—important for families, airport travelers, and longer trips.",
          },
        ].map((x, i) => (
          <FadeIn
            key={x.title}
            delay={0.03 * i}
          >
            <Card className="p-7">
              <h2 className="font-display text-lg font-semibold text-white">
                {x.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/70">{x.desc}</p>
            </Card>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
