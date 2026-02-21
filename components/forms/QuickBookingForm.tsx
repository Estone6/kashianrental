"use client";

import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import { cars } from "@/data/cars";
import { createWhatsAppLink, formatBookingMessage } from "@/lib/whatsapp";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { FieldError, Input, Label, Select, Textarea } from "../ui/Field";
import { cn } from "../utils/cn";

type Mode = "Self Drive" | "With Driver";

type FormState = {
  name: string;
  phone: string;
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  dropDate: string;
  carSelected: string;
  mode: Mode;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

function isValidPhone(v: string) {
  const digits = v.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13;
}

export function QuickBookingForm() {
  const carOptions = useMemo(() => cars.map((c) => c.name), []);
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState<FormState>({
    name: "",
    phone: "",
    pickupLocation: "Varanasi",
    dropLocation: "",
    pickupDate: "",
    dropDate: "",
    carSelected: carOptions[0] ?? "",
    mode: "Self Drive",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});

  function validate(next: FormState) {
    const e: Errors = {};
    if (!next.name.trim()) e.name = "Full name is required.";
    if (!next.phone.trim()) e.phone = "Phone number is required.";
    else if (!isValidPhone(next.phone)) e.phone = "Enter a valid phone number.";
    if (!next.pickupLocation.trim())
      e.pickupLocation = "Pickup location is required.";
    if (!next.dropLocation.trim())
      e.dropLocation = "Drop location is required.";
    if (!next.pickupDate) e.pickupDate = "Pickup date is required.";
    if (!next.dropDate) e.dropDate = "Drop date is required.";
    if (!next.carSelected) e.carSelected = "Select a car.";
    if (next.pickupDate && next.dropDate && next.dropDate < next.pickupDate) {
      e.dropDate = "Drop date must be same or after pickup date.";
    }
    return e;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const e2 = validate(state);
    setErrors(e2);
    if (Object.keys(e2).length) return;

    setLoading(true);
    const message = formatBookingMessage({
      name: state.name.trim(),
      phone: state.phone.trim(),
      pickupLocation: state.pickupLocation.trim(),
      dropLocation: state.dropLocation.trim(),
      pickupDate: state.pickupDate,
      dropDate: state.dropDate,
      carSelected: state.carSelected,
      mode: state.mode,
      message: state.message,
    });

    const href = createWhatsAppLink(message);
    window.location.href = href;
  }

  return (
    <Card className="overflow-hidden">
      <div className="border-b border-white/10 bg-white/5 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-display text-xl font-semibold text-white">
            Quick Booking
          </h2>
          <Badge>Varanasi Delivery</Badge>
          <Badge>Self Drive Focus</Badge>
        </div>
        <p className="mt-2 text-sm text-white/70">
          Fill details below and we’ll open WhatsApp with a ready-to-send
          booking request.
        </p>
        <p className="mt-2 rounded-xl border border-kcr-gold/30 bg-kcr-gold/10 px-3 py-2 text-xs font-semibold text-kcr-gold">
          1-day drive: 200 km max included
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="p-6"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={state.name}
              hasError={!!errors.name}
              onChange={(e) =>
                setState((s) => ({ ...s, name: e.target.value }))
              }
              placeholder="Your name"
              autoComplete="name"
              required
            />
            <FieldError>{errors.name}</FieldError>
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              value={state.phone}
              hasError={!!errors.phone}
              onChange={(e) =>
                setState((s) => ({ ...s, phone: e.target.value }))
              }
              placeholder="10-digit mobile number"
              autoComplete="tel"
              inputMode="tel"
              required
            />
            <FieldError>{errors.phone}</FieldError>
          </div>

          <div>
            <Label htmlFor="pickupLocation">Pickup Location</Label>
            <Input
              id="pickupLocation"
              value={state.pickupLocation}
              hasError={!!errors.pickupLocation}
              onChange={(e) =>
                setState((s) => ({ ...s, pickupLocation: e.target.value }))
              }
              placeholder="Varanasi"
              required
            />
            <FieldError>{errors.pickupLocation}</FieldError>
          </div>

          <div>
            <Label htmlFor="dropLocation">Drop Location</Label>
            <Input
              id="dropLocation"
              value={state.dropLocation}
              hasError={!!errors.dropLocation}
              onChange={(e) =>
                setState((s) => ({ ...s, dropLocation: e.target.value }))
              }
              placeholder="Drop location"
              required
            />
            <FieldError>{errors.dropLocation}</FieldError>
          </div>

          <div>
            <Label htmlFor="pickupDate">Pickup Date</Label>
            <Input
              id="pickupDate"
              type="date"
              value={state.pickupDate}
              hasError={!!errors.pickupDate}
              onChange={(e) =>
                setState((s) => ({ ...s, pickupDate: e.target.value }))
              }
              required
            />
            <FieldError>{errors.pickupDate}</FieldError>
          </div>

          <div>
            <Label htmlFor="dropDate">Drop Date</Label>
            <Input
              id="dropDate"
              type="date"
              value={state.dropDate}
              hasError={!!errors.dropDate}
              onChange={(e) =>
                setState((s) => ({ ...s, dropDate: e.target.value }))
              }
              required
            />
            <FieldError>{errors.dropDate}</FieldError>
          </div>

          <div>
            <Label htmlFor="carSelected">Select Car</Label>
            <div className="relative">
              <Select
                id="carSelected"
                value={state.carSelected}
                hasError={!!errors.carSelected}
                onChange={(e) =>
                  setState((s) => ({ ...s, carSelected: e.target.value }))
                }
                required
              >
                {carOptions.map((name) => (
                  <option
                    key={name}
                    value={name}
                    className="bg-kcr-bg"
                  >
                    {name}
                  </option>
                ))}
              </Select>
              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white/50">
                ▾
              </div>
            </div>
            <FieldError>{errors.carSelected}</FieldError>
          </div>

          <div>
            <Label htmlFor="mode">Mode</Label>
            <div className="mt-2 flex rounded-2xl border border-white/10 bg-white/5 p-1">
              {(["Self Drive", "With Driver"] as const).map((m) => {
                const active = state.mode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setState((s) => ({ ...s, mode: m }))}
                    className={cn(
                      "focus-ring flex-1 rounded-2xl px-4 py-2 text-sm font-semibold transition",
                      active
                        ? "bg-kcr-gold text-black"
                        : "text-white/70 hover:text-white",
                    )}
                    aria-pressed={active}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-white/55">
              Self drive is our primary service. Driver option is available on
              request.
            </p>
          </div>
        </div>

        <div className="mt-4">
          <Label htmlFor="message">Remarks (optional)</Label>
          <Textarea
            id="message"
            value={state.message}
            onChange={(e) =>
              setState((s) => ({ ...s, message: e.target.value }))
            }
            placeholder="Any pickup notes? (airport, hotel, landmark, etc.)"
          />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            type="submit"
            className={cn("w-full sm:w-auto", loading ? "opacity-80" : "")}
          >
            {loading ? "Opening WhatsApp..." : "Book Car / Bike"}
          </Button>
          <p className="text-xs leading-5 text-white/60">
            By submitting, you’ll be redirected to WhatsApp to confirm your
            booking with KR.
          </p>
        </div>
      </form>
    </Card>
  );
}
