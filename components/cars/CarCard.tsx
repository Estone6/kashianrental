import Image from "next/image";
import Link from "next/link";
import { Fuel, Gauge, Users } from "lucide-react";
import type { Car } from "@/data/cars";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

export function CarCard(props: { car: Car }) {
  const { car } = props;
  const href = createWhatsAppLink(
    [
      "Hello KASHIAN RENTAL (KR),",
      "",
      "Booking Request from Website:",
      "",
      `Car Selected: ${car.name}`,
      "Mode: Self Drive",
      "",
      "Please confirm availability and pricing.",
    ].join("\n"),
  );

  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={car.images[0]}
          alt={`${car.name} self drive rental in Varanasi`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          {car.selfDriveAvailable ? <Badge>Self Drive</Badge> : null}
          <Badge className="border-white/10 bg-white/5 text-white/85">
            ₹{car.pricePerDay.toLocaleString("en-IN")}/day
          </Badge>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-white">
          {car.name}
        </h3>
        <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-white/70">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-kcr-gold" />
            {car.seats} Seats
          </div>
          <div className="flex items-center gap-2">
            <Gauge className="h-4 w-4 text-kcr-gold" />
            {car.transmission}
          </div>
          <div className="flex items-center gap-2">
            <Fuel className="h-4 w-4 text-kcr-gold" />
            {car.fuel}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Button
            href={`/cars/${car.slug}`}
            variant="secondary"
            className="w-full sm:w-auto"
          >
            View Details
          </Button>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto"
          >
            <Button className="w-full">Book Self Drive</Button>
          </a>
        </div>
      </div>
    </Card>
  );
}
