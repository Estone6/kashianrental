import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ShieldCheck,
  FileText,
  BadgeIndianRupee,
  CheckCircle2,
} from "lucide-react";
import { cars, getCarBySlug } from "@/data/cars";
import { CarGallery } from "@/components/cars/CarGallery";
import { FadeIn } from "@/components/motion/FadeIn";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildMetadata } from "@/lib/seo";
import { createWhatsAppLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return cars.map((c) => ({ slug: c.slug }));
}

export function generateMetadata(props: {
  params: { slug: string };
}): Metadata {
  const car = getCarBySlug(props.params.slug);
  if (!car) return {};

  return buildMetadata({
    title: `${car.name} Self Drive Rental in Varanasi | KR`,
    description: `${car.name} self drive car rental in Varanasi with transparent pricing, security deposit, and quick WhatsApp booking. Ideal for airport delivery and outstation trips from Varanasi.`,
    path: `/cars/${car.slug}`,
    keywords: [
      "self drive car rental in varanasi",
      `${car.name.toLowerCase()} self drive varanasi`,
      "self drive car at varanasi airport",
      "outstation cab from varanasi",
      "monthly self drive car rental varanasi",
      "best self drive car rental varanasi",
    ],
  });
}

function formatMoneyINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function CarDetailsPage(props: { params: { slug: string } }) {
  const car = getCarBySlug(props.params.slug);
  if (!car) notFound();

  const weekly = Math.round(car.pricePerDay * 6.5);
  const bookingHref = createWhatsAppLink(
    [
      "Hello KASHIAN RENTAL (KR),",
      "",
      "Booking Request from Website:",
      "",
      `Car Selected: ${car.name}`,
      "Mode: Self Drive",
      "",
      "Pickup Location: Varanasi",
      "Drop Location: Varanasi",
      "",
      "Please confirm availability and pricing.",
    ].join("\n"),
  );

  return (
    <section className="container-px mx-auto max-w-6xl py-14">
      <FadeIn>
        <div className="flex flex-wrap items-center gap-2 text-sm text-white/60">
          <Link
            href="/cars"
            className="hover:text-white"
          >
            Cars
          </Link>
          <span>/</span>
          <span className="text-white/80">{car.name}</span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {car.name} Self Drive Rental in Varanasi
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
          {car.description}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Badge>Self Drive</Badge>
          <Badge className="border-white/10 bg-white/5 text-white/85">
            {formatMoneyINR(car.pricePerDay)}/day
          </Badge>
          <Badge className="border-white/10 bg-white/5 text-white/85">
            {car.transmission}
          </Badge>
          <Badge className="border-white/10 bg-white/5 text-white/85">
            {car.fuel}
          </Badge>
          <Badge className="border-white/10 bg-white/5 text-white/85">
            {car.seats} Seats
          </Badge>
        </div>
      </FadeIn>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <FadeIn>
          <CarGallery
            images={car.images}
            alt={`${car.name} self drive car rental in Varanasi`}
          />
        </FadeIn>

        <FadeIn delay={0.05}>
          <Card className="p-6">
            <SectionHeading
              eyebrow="Pricing"
              title="Plans & deposit"
              description="Simple pricing for self drive in Varanasi. Final quote depends on dates and delivery point."
            />

            <div className="mt-6 grid gap-3">
              {[
                { label: "Daily", value: formatMoneyINR(car.pricePerDay) },
                { label: "Weekly", value: formatMoneyINR(weekly) },
                { label: "Monthly", value: formatMoneyINR(car.pricePerMonth) },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <span className="text-sm font-semibold text-white/80">
                    {row.label}
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-kcr-gold/30 bg-kcr-gold/15 p-4">
              <p className="text-sm font-semibold text-kcr-gold">
                1-day drive: 200 km max
              </p>
              <p className="mt-1 text-sm text-white/85">
                Daily rental include up to{" "}
                <strong className="text-white">200 km</strong> per day. Extra km
                charges apply beyond this limit.
              </p>
            </div>

            <div className="mt-5 rounded-2xl border border-kcr-gold/20 bg-kcr-gold/10 p-4">
              <div className="flex items-start gap-3">
                <BadgeIndianRupee className="mt-0.5 h-5 w-5 text-kcr-gold" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Security deposit
                  </p>
                  <p className="mt-1 text-sm text-white/75">
                    Refundable deposit:{" "}
                    <strong className="text-white">
                      {formatMoneyINR(car.securityDeposit)}
                    </strong>
                    . Returned after vehicle check and closure.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={bookingHref}
                target="_blank"
                rel="noreferrer"
              >
                <Button className="w-full sm:w-auto">Book This Car</Button>
              </a>
              <Button
                href="/cars"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                View all cars
              </Button>
            </div>
          </Card>
        </FadeIn>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        <FadeIn>
          <Card className="p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 text-kcr-gold" />
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Specifications
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-white/70">
                  <li>
                    <strong className="text-white/85">Transmission:</strong>{" "}
                    {car.transmission}
                  </li>
                  <li>
                    <strong className="text-white/85">Fuel:</strong> {car.fuel}
                  </li>
                  <li>
                    <strong className="text-white/85">Seats:</strong>{" "}
                    {car.seats}
                  </li>
                  <li>
                    <strong className="text-white/85">Self drive:</strong>{" "}
                    {car.selfDriveAvailable ? "Available" : "Not available"}
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.03}>
          <Card className="p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-kcr-gold" />
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Features
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/70">
                  {car.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.06}>
          <Card className="p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-kcr-gold" />
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Ideal for
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/70">
                  {car.idealFor.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </FadeIn>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <FadeIn>
          <Card className="p-6">
            <div className="flex items-start gap-3">
              <FileText className="mt-0.5 h-5 w-5 text-kcr-gold" />
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Required documents for self drive
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/70">
                  <li>Valid Driving License (original)</li>
                  <li>One government ID (Aadhaar/Passport/Voter ID)</li>
                  <li>Refundable security deposit as per car model</li>
                  <li>
                    Basic verification at pickup (Varanasi / VNS delivery)
                  </li>
                  <li>Pan card and one family members adhar card</li>
                  <li>Learner&apos;s license is not allowed</li>
                </ul>
                <p className="mt-4 text-xs text-white/55">
                  Document requirements may vary slightly based on the booking
                  duration and delivery location.
                </p>
              </div>
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.05}>
          <Card className="p-6">
            <SectionHeading
              eyebrow="Included"
              title="What you get with KR"
              description="Designed for a smooth self drive experience in Varanasi."
            />
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {[
                "200 km/day included for 1-day rental (extra km charges apply)",
                "Clean & sanitized car handover",
                "Basic local support during rental period",
                "Airport/city delivery options (subject to slot availability)",
                "Transparent deposit & documentation",
              ].map((x) => (
                <li
                  key={x}
                  className="flex items-start gap-2"
                >
                  <span className="mt-0.5 text-kcr-gold">✓</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <a
                href={bookingHref}
                target="_blank"
                rel="noreferrer"
              >
                <Button className="w-full">Book {car.name} on WhatsApp</Button>
              </a>
            </div>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
