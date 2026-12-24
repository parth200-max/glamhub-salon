import { CONSULTATION_OPTION, SERVICES } from "@/data/services";
import { SALON_INFO } from "@/data/salon";

export interface BookingFormValues {
  serviceId: string;
  preferredDate: string;
  preferredTime: string;
  fullName: string;
  phone: string;
  notes: string;
}

export interface BookingValidationErrors {
  serviceId?: string;
  preferredDate?: string;
  preferredTime?: string;
  fullName?: string;
  phone?: string;
}

export interface BookingRequestPayload extends BookingFormValues {
  serviceName: string;
  timezone: "Asia/Kolkata";
}

export interface BookingSubmissionResult {
  mode: "demo" | "whatsapp_ready";
  referenceId: string;
  submittedAt: string;
  headline: string;
  detail: string;
  whatsappUrl?: string;
  whatsappMessage?: string;
}

export interface BookingProvider {
  submitRequest(
    payload: BookingRequestPayload
  ): Promise<BookingSubmissionResult>;
}

export const TIME_WINDOWS = [
  "10:00 AM – 12:00 PM",
  "12:00 PM – 3:00 PM",
  "3:00 PM – 6:00 PM",
  "6:00 PM – 9:00 PM",
] as const;

export function getTodayKolkataISO(): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(new Date());
}

export function resolveServiceName(serviceId: string): string {
  if (!serviceId) return "";
  if (serviceId === CONSULTATION_OPTION.id) {
    return CONSULTATION_OPTION.name;
  }
  return SERVICES.find((s) => s.id === serviceId)?.name ?? "";
}

export function validateBookingForm(
  values: BookingFormValues
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};
  const today = getTodayKolkataISO();

  if (!values.serviceId) {
    errors.serviceId = "Please select a service or consultation request.";
  }

  if (!values.preferredDate) {
    errors.preferredDate = "Please choose a preferred date.";
  } else if (values.preferredDate < today) {
    errors.preferredDate = "Past dates cannot be selected. Choose today or later.";
  }

  if (!values.preferredTime) {
    errors.preferredTime = "Please choose a preferred time window.";
  }

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter at least 2 characters for your name.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Please enter a phone number.";
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phone = "Please enter a valid 10 to 15 digit phone number.";
  }

  return errors;
}

export function buildWhatsAppPrefill(
  payload: BookingRequestPayload,
  whatsappDigits: string
): { url: string; message: string } {
  const lines = [
    `Hello ${SALON_INFO.name}, I would like to request an appointment:`,
    `Service: ${payload.serviceName}`,
    `Preferred date: ${payload.preferredDate}`,
    `Preferred time (${payload.timezone}): ${payload.preferredTime}`,
    `Name: ${payload.fullName.trim()}`,
    `Phone: ${payload.phone.trim()}`,
  ];

  if (payload.notes.trim()) {
    lines.push(`Notes: ${payload.notes.trim()}`);
  }

  const message = lines.join("\n");
  const cleanNumber = whatsappDigits.replace(/\D/g, "");
  const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  return { url, message };
}

/**
 * Only returns a WhatsApp number when explicitly configured and verified
 * via NEXT_PUBLIC_SALON_WHATSAPP_NUMBER. Remains null in demo mode.
 */
export function getVerifiedWhatsAppNumber(): string | null {
  const configured = process.env.NEXT_PUBLIC_SALON_WHATSAPP_NUMBER?.trim();
  if (!configured) return null;
  const digits = configured.replace(/\D/g, "");
  return digits.length >= 10 ? digits : null;
}

export class DemoBookingProvider implements BookingProvider {
  async submitRequest(
    payload: BookingRequestPayload
  ): Promise<BookingSubmissionResult> {
    const referenceId = `DEMO-${Date.now().toString(36).toUpperCase()}`;
    const submittedAt = new Date().toISOString();
    const verifiedWhatsApp = getVerifiedWhatsAppNumber();

    if (verifiedWhatsApp) {
      const { url, message } = buildWhatsAppPrefill(payload, verifiedWhatsApp);
      return {
        mode: "whatsapp_ready",
        referenceId,
        submittedAt,
        headline: "Request prepared for WhatsApp.",
        detail:
          "No slot is confirmed yet. Use the button below to open your prefilled WhatsApp message when ready.",
        whatsappUrl: url,
        whatsappMessage: message,
      };
    }

    return {
      mode: "demo",
      referenceId,
      submittedAt,
      headline: SALON_INFO.policies.demoBookingResult,
      detail:
        "This preview was generated locally. Nothing was sent to the salon or stored.",
    };
  }
}

export const defaultBookingProvider: BookingProvider = new DemoBookingProvider();
