import type { Metadata } from "next";
import Link from "next/link";
import {
  Car,
  Crown,
  ShieldCheck,
  Timer,
  MapPin,
  Plane,
  Route,
  HeartHandshake,
} from "lucide-react";
import { cars } from "@/data/cars";
import { FadeIn } from "@/components/motion/FadeIn";
import { QuickBookingForm } from "@/components/forms/QuickBookingForm";
import { CarCard } from "@/components/cars/CarCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car & Bike Self Drive Rental in Varanasi | KR – Kashian Rental",
  description:
    "Looking for car or bike self drive rental in Varanasi? KR offers affordable cars, bikes, SUV rental, airport delivery & outstation trips. Book instantly on WhatsApp.",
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
});

const faqs = [
  {
    question:
      "What documents are required for self drive car rental in Varanasi?",
    answer:
      "For self drive bookings, you typically need a valid driving license and one government ID (Aadhaar/Passport/Voter ID). KR will confirm the exact document list on WhatsApp based on your booking and pickup point in Varanasi.",
  },
  {
    question:
      "Do you deliver self drive cars at Varanasi Airport (Babatpur / VNS)?",
    answer:
      "Yes. We can arrange self drive car delivery at Lal Bahadur Shastri International Airport (VNS/Babatpur) and key locations across Varanasi, subject to availability and slot timing.",
  },
  {
    question: "Is there a security deposit for self drive cars?",
    answer:
      "Yes, a refundable security deposit is required for self drive rental. The amount depends on the vehicle (car/bike, hatchback/sedan/SUV). You’ll see the deposit on the detail page and we confirm it again on WhatsApp.",
  },
  {
    question:
      "Can I take the self drive car for outstation trips from Varanasi?",
    answer:
      "Yes. Outstation self drive trips from Varanasi are allowed. For 1-day drives, the maximum limit is 200 km (extra km charges apply beyond that). Tell us your route and dates, and KR will confirm pricing and required documents.",
  },
  {
    question: "Do you offer cars with driver as well?",
    answer:
      "Yes. While self drive is our primary service, we also provide chauffeur-driven cars, airport pickup, wedding car rental, and outstation trips from Varanasi on request.",
  },
] as const;

export default function HomePage() {
  const featured = cars.slice(0, 3);

  return (
    <>
      <FaqJsonLd
        id="kcr-jsonld-faq-home"
        faqs={[...faqs]}
      />

      <section className="container-px mx-auto max-w-6xl pt-14 pb-10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <FadeIn>
            <p className="text-xs font-semibold tracking-widest text-kcr-gold/90">
              PREMIUM SELF DRIVE IN VARANASI
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Car & Bike Self Drive Rental in Varanasi – KASHIAN RENTAL (KR)
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/70 sm:text-lg">
              Book verified cars and bikes with transparent pricing and quick
              delivery in Varanasi. Choose hatchback, sedan, SUV, or
              two-wheeler—perfect for city sightseeing, airport delivery, and
              outstation trips.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                href="#book"
                className="w-full sm:w-auto"
              >
                Book Car / Bike
              </Button>
              <Button
                href="/cars"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                View Cars
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: ShieldCheck, label: "Verified cars" },
                { icon: Timer, label: "Fast delivery" },
                { icon: Crown, label: "Premium feel" },
                { icon: Car, label: "Cars & bikes" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-white/10 bg-white/5 p-4"
                >
                  <item.icon className="h-5 w-5 text-kcr-gold" />
                  <p className="mt-2 text-xs font-semibold text-white/80">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div
              id="book"
              className="scroll-mt-24"
            >
              <QuickBookingForm />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="container-px mx-auto max-w-6xl py-14">
        <FadeIn>
          <SectionHeading
            eyebrow="Why KR"
            title="Best car & bike self drive rental in Varanasi—built for convenience"
            description="We keep self drive as the primary service: clean cars and bikes, quick handover, clear documentation, and a smooth WhatsApp-first booking experience for Varanasi customers."
          />
        </FadeIn>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Transparent pricing",
              desc: "Daily and monthly options with upfront deposit details—no surprises.",
            },
            {
              title: "Clean & sanitized vehicles",
              desc: "Every car is cleaned before delivery for a premium experience.",
            },
            {
              title: "Local Varanasi support",
              desc: "Fast coordination for BHU, Cantt, Assi Ghat, and VNS airport delivery.",
            },
          ].map((x, i) => (
            <FadeIn
              key={x.title}
              delay={0.05 * i}
            >
              <Card className="p-6">
                <h3 className="font-display text-lg font-semibold text-white">
                  {x.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/70">{x.desc}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="container-px mx-auto max-w-6xl py-14">
        <FadeIn>
          <SectionHeading
            eyebrow="Services"
            title="Self drive first, plus complete car rental services in Varanasi"
            description="Choose self drive as your main option. We also support chauffeur-driven cars, airport pickup, outstation trips, and wedding car rental in Varanasi."
          />
        </FadeIn>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            {
              icon: Car,
              title: "Self Drive Car Rental (Primary)",
              desc: "Daily/weekly/monthly self drive cars in Varanasi with flexible pickup and drop.",
            },
            {
              icon: Plane,
              title: "Airport Delivery / Pickup",
              desc: "Delivery at VNS (Babatpur) and key city points for fast handover.",
            },
            {
              icon: Route,
              title: "Outstation Trips from Varanasi",
              desc: "Drive to Ayodhya, Prayagraj, Lucknow and more—tell us your plan on WhatsApp.",
            },
            {
              icon: HeartHandshake,
              title: "Wedding Car Rental",
              desc: "Premium cars for weddings and family events with quick availability checks.",
            },
          ].map((s, i) => (
            <FadeIn
              key={s.title}
              delay={0.05 * i}
            >
              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl border border-kcr-gold/25 bg-kcr-gold/10 p-3">
                    <s.icon className="h-5 w-5 text-kcr-gold" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/70">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="container-px mx-auto max-w-6xl py-14">
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Featured"
              title="Featured self drive cars in Varanasi"
              description="Popular picks for Varanasi city rides, airport delivery, and outstation trips."
            />
            <Button
              href="/cars"
              variant="secondary"
            >
              View all cars
            </Button>
          </div>
        </FadeIn>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {featured.map((car, i) => (
            <FadeIn
              key={car.id}
              delay={0.05 * i}
            >
              <CarCard car={car} />
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="container-px mx-auto max-w-6xl py-14">
        <FadeIn>
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted car rental in Varanasi for self drive"
            description="Realistic customer-style feedback highlighting what matters for local SEO: Varanasi delivery, clean cars, and quick booking."
          />
        </FadeIn>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              name: "Aman S.",
              text: "Booked a self drive car in Varanasi for 3 days. The Swift was clean, pickup near Cantt was quick, and pricing was transparent. Smooth experience with KCR.",
            },
            {
              name: "Neha P.",
              text: "We took an Innova self drive from Varanasi for an outstation trip. Car condition was excellent and WhatsApp booking was super easy. Highly recommended.",
            },
            {
              name: "Rohit K.",
              text: "Needed airport delivery at VNS for a Creta self drive. KR coordinated perfectly, handover was fast, and the SUV was comfortable for city + highway.",
            },
          ].map((t, i) => (
            <FadeIn
              key={t.name}
              delay={0.05 * i}
            >
              <Card className="p-6">
                <p className="text-sm leading-6 text-white/75">“{t.text}”</p>
                <p className="mt-4 text-sm font-semibold text-white">
                  {t.name}
                </p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="container-px mx-auto max-w-6xl py-14">
        <FadeIn>
          <SectionHeading
            eyebrow="FAQ"
            title="Self drive car rental in Varanasi — FAQs"
            description="Quick answers to common booking questions."
          />
        </FadeIn>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {faqs.map((f, i) => (
            <FadeIn
              key={f.question}
              delay={0.03 * i}
            >
              <details className="group rounded-3xl border border-white/10 bg-white/5 p-6">
                <summary className="cursor-pointer list-none font-semibold text-white/90">
                  <div className="flex items-start justify-between gap-4">
                    <span>{f.question}</span>
                    <span className="text-kcr-gold transition group-open:rotate-45">
                      +
                    </span>
                  </div>
                </summary>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  {f.answer}
                </p>
              </details>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="mt-10 rounded-3xl border border-kcr-gold/20 bg-kcr-gold/10 p-6">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl border border-kcr-gold/30 bg-kcr-bg/50 p-3">
                <MapPin className="h-5 w-5 text-kcr-gold" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  Need the best car & bike self drive rental in Varanasi today?
                </p>
                <p className="mt-2 text-sm text-white/70">
                  Go to{" "}
                  <Link
                    href="/cars"
                    className="text-kcr-gold hover:underline"
                  >
                    Cars & Bikes
                  </Link>{" "}
                  to choose a vehicle, or use the booking form above to message
                  us instantly.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
