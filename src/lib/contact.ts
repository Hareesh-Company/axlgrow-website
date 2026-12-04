import { z } from "zod";

/** Service options shown in every enquiry form. Values double as URL params (?service=…). */
export const serviceOptions = [
  { value: "staff-management", label: "Staff Management" },
  { value: "digital-marketing", label: "Digital Marketing" },
  { value: "it-services", label: "IT Services" },
  { value: "other", label: "Other" },
] as const;

export type ServiceValue = (typeof serviceOptions)[number]["value"];

const serviceValues = serviceOptions.map((o) => o.value) as [
  ServiceValue,
  ...ServiceValue[],
];

export function isServiceValue(v: unknown): v is ServiceValue {
  return typeof v === "string" && (serviceValues as string[]).includes(v);
}

export function serviceLabel(v: ServiceValue) {
  return serviceOptions.find((o) => o.value === v)?.label ?? v;
}

/**
 * Single source of truth for enquiry validation, shared by the browser form
 * (instant feedback) and the API route (authoritative check).
 */
export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Please keep your name under 100 characters."),
  companyName: z
    .string()
    .trim()
    .max(120, "Please keep the company name under 120 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(200, "Please enter a shorter email address.")
    .pipe(
      z.email("Please enter a valid email address, e.g. name@company.com."),
    ),
  phone: z
    .string()
    .trim()
    .max(25, "Please enter a valid phone number.")
    .refine(
      (v) => v === "" || /^\+?[0-9\s\-().]{7,25}$/.test(v),
      "Please enter a valid phone number, e.g. +971 50 123 4567.",
    ),
  service: z.enum(serviceValues, {
    error: "Please choose the service you're interested in.",
  }),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a short subject.")
    .max(150, "Please keep the subject under 150 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(5000, "Please keep your message under 5,000 characters."),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type FieldErrors = Partial<Record<ContactField, string>>;

/** Flattens zod issues into one message per field. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as ContactField | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

export type ContactResponse =
  | { ok: true }
  | { ok: false; code: "validation"; fieldErrors: FieldErrors }
  | {
      ok: false;
      code:
        | "rate_limited"
        | "not_configured"
        | "delivery_failed"
        | "bad_request";
      message: string;
    };
