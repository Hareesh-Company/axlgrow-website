"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/forms/ContactForm";
import { isServiceValue } from "@/lib/contact";

/** Contact form that preselects the service from `?service=` (e.g. /contact?service=it-services). */
export function ContactFormFromQuery() {
  const params = useSearchParams();
  const service = params.get("service");
  const valid = isServiceValue(service) ? service : undefined;
  return <ContactForm key={valid ?? "none"} defaultService={valid} />;
}
