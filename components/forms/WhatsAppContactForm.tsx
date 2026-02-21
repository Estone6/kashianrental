"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { FieldError, Input, Label, Textarea } from "../ui/Field";

type State = { name: string; phone: string; message: string };

function isValidPhone(v: string) {
  const digits = v.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13;
}

export function WhatsAppContactForm(props: { title?: string }) {
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState<State>({
    name: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof State, string>>>(
    {},
  );

  function validate(s: State) {
    const e: Partial<Record<keyof State, string>> = {};
    if (!s.name.trim()) e.name = "Name is required.";
    if (!s.phone.trim()) e.phone = "Phone number is required.";
    else if (!isValidPhone(s.phone)) e.phone = "Enter a valid phone number.";
    if (!s.message.trim()) e.message = "Message is required.";
    return e;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const e2 = validate(state);
    setErrors(e2);
    if (Object.keys(e2).length) return;
    setLoading(true);

    const message = [
      "Hello KASHIAN RENTAL (KR),",
      "",
      "Contact Request from Website:",
      "",
      `Name: ${state.name.trim()}`,
      `Phone: ${state.phone.trim()}`,
      "",
      state.message.trim(),
    ].join("\n");

    window.location.href = createWhatsAppLink(message);
  }

  return (
    <Card className="p-6">
      <p className="font-display text-lg font-semibold text-white">
        {props.title ?? "WhatsApp us"}
      </p>
      <p className="mt-2 text-sm text-white/70">
        Send a quick message and we’ll reply with availability and pricing.
      </p>

      <form
        onSubmit={onSubmit}
        className="mt-5 grid gap-4"
      >
        <div>
          <Label htmlFor="cname">Full Name</Label>
          <Input
            id="cname"
            value={state.name}
            hasError={!!errors.name}
            onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))}
            placeholder="Your name"
            required
          />
          <FieldError>{errors.name}</FieldError>
        </div>

        <div>
          <Label htmlFor="cphone">Phone Number</Label>
          <Input
            id="cphone"
            value={state.phone}
            hasError={!!errors.phone}
            onChange={(e) => setState((s) => ({ ...s, phone: e.target.value }))}
            placeholder="10-digit mobile number"
            inputMode="tel"
            required
          />
          <FieldError>{errors.phone}</FieldError>
        </div>

        <div>
          <Label htmlFor="cmessage">Message</Label>
          <Textarea
            id="cmessage"
            value={state.message}
            hasError={!!errors.message}
            onChange={(e) =>
              setState((s) => ({ ...s, message: e.target.value }))
            }
            placeholder="Tell us pickup point, dates, and car preference (self drive / with driver)."
            required
          />
          <FieldError>{errors.message}</FieldError>
        </div>

        <Button
          type="submit"
          className="w-full"
        >
          {loading ? "Opening WhatsApp..." : "Send on WhatsApp"}
        </Button>
      </form>
    </Card>
  );
}
