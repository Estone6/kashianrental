import { WHATSAPP_BOOKING_NUMBER } from "./site";

export function createWhatsAppLink(message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_BOOKING_NUMBER}?text=${text}`;
}

export function formatBookingMessage(input: {
  name: string;
  phone: string;
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  dropDate: string;
  carSelected: string;
  mode: "Self Drive" | "With Driver";
  message?: string;
}) {
  const remarks = input.message?.trim() ?? "";

  return [
    "Name: " + input.name,
    "Phone Number: " + input.phone,
    "Pickup Location: " + input.pickupLocation,
    "Drop Location: " + input.dropLocation,
    "Pickup Date: " + input.pickupDate,
    "Drop Date: " + input.dropDate,
    "Car: " + input.carSelected,
    "Mode: " + input.mode,
    "Remarks: " + remarks,
  ].join("\n");
}

