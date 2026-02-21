import type { Metadata } from "next";
import { cars } from "@/data/cars";
import { CarCard } from "@/components/cars/CarCard";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Self Drive Cars & Bikes in Varanasi | SUV, Sedan, Hatchback & Two-Wheeler – KR",
  description:
    "Book self drive cars in Varanasi including Innova, Creta, Swift, Scorpio. Daily & monthly rental available with airport delivery.",
  path: "/cars",
  keywords: [
    "self drive cars in varanasi",
    "self drive car rental in varanasi",
    "innova self drive varanasi",
    "swift self drive varanasi",
    "suv self drive varanasi",
    "monthly self drive car rental varanasi",
    "self drive car at varanasi airport",
    "car rental in varanasi",
  ],
});

export default function CarsPage() {
  return (
    <section className="container-px mx-auto max-w-6xl py-14">
      <FadeIn>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Self Drive Cars in Varanasi
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
          Choose your car and book instantly on WhatsApp. We focus on{" "}
          <strong>self drive car rental in Varanasi</strong> with clean
          vehicles, clear deposits, and fast delivery across Varanasi and VNS
          airport (Babatpur).
        </p>
      </FadeIn>

      <div className="mt-10">
        <FadeIn>
          <SectionHeading
            title="Premium fleet — hatchback, sedan, and SUV"
            description="Tap “View Details” for specs, deposit, documents and pricing. Use “Book Self Drive” for a prefilled WhatsApp message with the selected car."
          />
        </FadeIn>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cars.map((car, i) => (
          <FadeIn
            key={car.id}
            delay={0.02 * i}
          >
            <CarCard car={car} />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
