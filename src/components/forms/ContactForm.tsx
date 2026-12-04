"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { links, site } from "@/content/site";
import {
  contactSchema,
  serviceOptions,
  toFieldErrors,
  type ContactField,
  type ContactResponse,
  type FieldErrors,
  type ServiceValue,
} from "@/lib/contact";
import { cn } from "@/lib/cn";

type Values = Record<ContactField, string>;
type Status = "idle" | "submitting" | "success" | "error";

const FIELD_ORDER: ContactField[] = [
  "fullName",
  "companyName",
  "email",
  "phone",
  "service",
  "subject",
  "message",
];

type Props = {
  defaultService?: ServiceValue;
  defaultSubject?: string;
  messagePlaceholder?: string;
  tone?: "light" | "dark";
};

export function ContactForm({
  defaultService,
  defaultSubject = "",
  messagePlaceholder = "Tell us about your business, what you need and any timelines.",
  tone = "light",
}: Props) {
  const uid = useId();
  const dark = tone === "dark";
  const initial: Values = {
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    service: defaultService ?? "",
    subject: defaultSubject,
    message: "",
  };

  const initialRef = useRef(initial);
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<ContactField, boolean>>
  >({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [sentTo, setSentTo] = useState({ name: "", email: "" });

  const formRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const startedAt = useRef(0);

  const shouldReset = useRef(false);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  // Pages stay mounted (hidden) across navigations, so clear a stale success
  // message when the visitor leaves. Unsent drafts are kept on purpose.
  useLayoutEffect(() => {
    const initialValues = initialRef.current;
    return () => {
      if (shouldReset.current) {
        shouldReset.current = false;
        setStatus("idle");
        setValues({ ...initialValues });
        setErrors({});
        setTouched({});
      }
    };
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
    if (status === "error") alertRef.current?.focus();
  }, [status]);

  const fieldId = (name: ContactField) => `${uid}-${name}`;

  const validate = (vals: Values) => {
    const r = contactSchema.safeParse(vals);
    return r.success ? {} : toFieldErrors(r.error);
  };

  const focusFirstError = (errs: FieldErrors) => {
    const first = FIELD_ORDER.find((f) => errs[f]);
    if (first) document.getElementById(fieldId(first))?.focus();
  };

  const onChange = (name: ContactField, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name] || errors[name]) {
      setErrors((cur) => ({ ...cur, [name]: validate(next)[name] }));
    }
  };

  const onBlur = (name: ContactField) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((cur) => ({ ...cur, [name]: validate(values)[name] }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    const errs = validate(values);
    if (Object.keys(errs).length) {
      setErrors(errs);
      setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])));
      focusFirstError(errs);
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: honeypotRef.current?.value ?? "",
          startedAt: startedAt.current,
        }),
      });
      const data = (await res
        .json()
        .catch(() => null)) as ContactResponse | null;

      if (data?.ok) {
        setSentTo({
          name: values.fullName.trim().split(/\s+/)[0],
          email: values.email.trim(),
        });
        setStatus("success");
        shouldReset.current = true;
        return;
      }
      if (data && data.code === "validation") {
        setErrors(data.fieldErrors);
        setStatus("idle");
        focusFirstError(data.fieldErrors);
        return;
      }
      setServerMessage(
        data && "message" in data
          ? data.message
          : "Something went wrong and your message was not sent.",
      );
      setStatus("error");
    } catch {
      setServerMessage(
        "We couldn't reach our server, so your message was not sent. Please check your connection and try again.",
      );
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setTouched({});
    setServerMessage("");
    setStatus("idle");
    shouldReset.current = false;
    startedAt.current = Date.now();
  };

  /* ---------------- Success ---------------- */
  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="animate-rise py-6 text-center outline-none sm:py-10"
      >
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-500/10">
          <CheckCircle2 aria-hidden className="size-9 text-emerald-500" />
        </span>
        <h3
          className={cn(
            "mt-6 font-display text-2xl font-semibold",
            dark ? "text-white" : "text-navy-900",
          )}
        >
          Thank you{sentTo.name ? `, ${sentTo.name}` : ""}. Your enquiry has
          been sent.
        </h3>
        <p
          className={cn(
            "mx-auto mt-3 max-w-md text-[15.5px] leading-relaxed",
            dark ? "text-white/65" : "text-ink-500",
          )}
        >
          Our team has received your message and will reply to{" "}
          <span className={dark ? "text-white" : "font-semibold text-navy-900"}>
            {sentTo.email}
          </span>
          . For anything urgent, message us on WhatsApp.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#1faa53] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#1a9147]"
          >
            <WhatsAppIcon className="size-[18px]" /> WhatsApp us
          </a>
          <button
            type="button"
            onClick={reset}
            className={cn(
              "inline-flex h-11 items-center justify-center rounded-md px-5 text-[15px] font-semibold ring-1 ring-inset transition-colors",
              dark
                ? "text-white ring-white/25 hover:bg-white/5"
                : "text-navy-900 ring-line hover:ring-navy-900/40",
            )}
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- Form ---------------- */
  const inputClass = (name: ContactField) =>
    cn(
      "mt-2 block w-full rounded-md px-4 py-3 text-[15px] outline-none transition-[box-shadow,border-color] disabled:opacity-60",
      dark
        ? "border bg-white/[0.04] text-white placeholder:text-white/35"
        : "border bg-white text-navy-900 placeholder:text-ink-500/60",
      errors[name]
        ? "border-red-500 focus:ring-2 focus:ring-red-500/25"
        : dark
          ? "border-white/15 focus:border-electric-400 focus:ring-2 focus:ring-electric-400/30"
          : "border-line focus:border-electric-600 focus:ring-2 focus:ring-electric-600/15",
    );

  const labelClass = cn(
    "block text-[13.5px] font-semibold",
    dark ? "text-white/85" : "text-navy-900",
  );
  const submitting = status === "submitting";

  const describedBy = (name: ContactField, extra?: string) =>
    [errors[name] ? `${fieldId(name)}-error` : null, extra]
      .filter(Boolean)
      .join(" ") || undefined;

  const errorText = (name: ContactField) =>
    errors[name] ? (
      <p
        id={`${fieldId(name)}-error`}
        className="mt-1.5 flex items-start gap-1.5 text-[13px] font-medium text-red-500"
      >
        <AlertCircle aria-hidden className="mt-0.5 size-3.5 shrink-0" />
        {errors[name]}
      </p>
    ) : null;

  const required = (
    <span className="text-red-500">
      <span aria-hidden> *</span>
      <span className="sr-only"> (required)</span>
    </span>
  );

  const optional = (
    <span
      className={cn("font-normal", dark ? "text-white/45" : "text-ink-500")}
    >
      {" "}
      (optional)
    </span>
  );

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-busy={submitting}
      aria-label="Enquiry form"
      className="space-y-5"
    >
      {status === "error" && (
        <div
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          className="rounded-lg border border-red-500/30 bg-red-500/[0.06] p-4 outline-none"
        >
          <p
            className={cn(
              "flex items-start gap-2.5 text-[14.5px] font-semibold",
              dark ? "text-red-300" : "text-red-700",
            )}
          >
            <AlertCircle aria-hidden className="mt-0.5 size-[18px] shrink-0" />
            {serverMessage}
          </p>
          <p
            className={cn(
              "mt-2 pl-7 text-[14px]",
              dark ? "text-white/70" : "text-ink-700",
            )}
          >
            Please try again, or contact us directly on{" "}
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-2"
            >
              WhatsApp
            </a>{" "}
            or at{" "}
            <a
              href={links.email}
              className="font-semibold underline underline-offset-2"
            >
              {site.email}
            </a>
            . Your details are still in the form.
          </p>
        </div>
      )}

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it */}
      <div
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label>
          Website
          <input
            ref={honeypotRef}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId("fullName")} className={labelClass}>
            Full name{required}
          </label>
          <input
            id={fieldId("fullName")}
            name="fullName"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => onChange("fullName", e.target.value)}
            onBlur={() => onBlur("fullName")}
            aria-invalid={!!errors.fullName}
            aria-describedby={describedBy("fullName")}
            aria-required
            disabled={submitting}
            className={inputClass("fullName")}
          />
          {errorText("fullName")}
        </div>
        <div>
          <label htmlFor={fieldId("companyName")} className={labelClass}>
            Company name{optional}
          </label>
          <input
            id={fieldId("companyName")}
            name="companyName"
            autoComplete="organization"
            value={values.companyName}
            onChange={(e) => onChange("companyName", e.target.value)}
            onBlur={() => onBlur("companyName")}
            aria-invalid={!!errors.companyName}
            aria-describedby={describedBy("companyName")}
            disabled={submitting}
            className={inputClass("companyName")}
          />
          {errorText("companyName")}
        </div>
        <div>
          <label htmlFor={fieldId("email")} className={labelClass}>
            Email address{required}
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => onChange("email", e.target.value)}
            onBlur={() => onBlur("email")}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            aria-required
            disabled={submitting}
            className={inputClass("email")}
          />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor={fieldId("phone")} className={labelClass}>
            Phone number{optional}
          </label>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+971"
            value={values.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            onBlur={() => onBlur("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
            disabled={submitting}
            className={inputClass("phone")}
          />
          {errorText("phone")}
        </div>
        <div>
          <label htmlFor={fieldId("service")} className={labelClass}>
            Service interested in{required}
          </label>
          <select
            id={fieldId("service")}
            name="service"
            value={values.service}
            onChange={(e) => onChange("service", e.target.value)}
            onBlur={() => onBlur("service")}
            aria-invalid={!!errors.service}
            aria-describedby={describedBy("service")}
            aria-required
            disabled={submitting}
            className={cn(
              inputClass("service"),
              "appearance-none bg-[length:16px] bg-[right_14px_center] bg-no-repeat pr-10",
              values.service === "" &&
                (dark ? "text-white/40" : "text-ink-500/70"),
            )}
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${dark ? "%23ffffff" : "%230b1a3a"}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
            }}
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value} className="text-navy-900">
                {o.label}
              </option>
            ))}
          </select>
          {errorText("service")}
        </div>
        <div>
          <label htmlFor={fieldId("subject")} className={labelClass}>
            Subject{required}
          </label>
          <input
            id={fieldId("subject")}
            name="subject"
            value={values.subject}
            onChange={(e) => onChange("subject", e.target.value)}
            onBlur={() => onBlur("subject")}
            aria-invalid={!!errors.subject}
            aria-describedby={describedBy("subject")}
            aria-required
            disabled={submitting}
            className={inputClass("subject")}
          />
          {errorText("subject")}
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor={fieldId("message")} className={labelClass}>
            Message{required}
          </label>
          <span
            id={`${fieldId("message")}-count`}
            className={cn(
              "text-[12px] tabular-nums",
              dark ? "text-white/40" : "text-ink-500",
            )}
          >
            {values.message.length.toLocaleString()} / 5,000
          </span>
        </div>
        <textarea
          id={fieldId("message")}
          name="message"
          rows={5}
          placeholder={messagePlaceholder}
          value={values.message}
          onChange={(e) => onChange("message", e.target.value)}
          onBlur={() => onBlur("message")}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy(
            "message",
            `${fieldId("message")}-count`,
          )}
          aria-required
          maxLength={5000}
          disabled={submitting}
          className={cn(inputClass("message"), "resize-y")}
        />
        {errorText("message")}
      </div>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p
          className={cn(
            "text-[12.5px] leading-relaxed sm:max-w-xs",
            dark ? "text-white/50" : "text-ink-500",
          )}
        >
          We use your details only to respond to your enquiry.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className={cn(
            "inline-flex h-12 items-center justify-center gap-2.5 rounded-md px-7 text-[15px] font-semibold transition-colors disabled:cursor-wait disabled:opacity-80",
            dark
              ? "bg-white text-navy-900 hover:bg-electric-50"
              : "bg-electric-600 text-white shadow-[0_10px_30px_-12px_rgb(31_91_255/0.65)] hover:bg-electric-700",
          )}
        >
          {submitting ? (
            <>
              <Loader2 aria-hidden className="size-[18px] animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send aria-hidden className="size-[17px]" />
              Send enquiry
            </>
          )}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {submitting ? "Sending your enquiry" : ""}
      </p>
      <noscript>
        <p className="text-sm text-red-600">
          This form needs JavaScript. Please email{" "}
          <a href={`mailto:${site.email}`} className="underline">
            {site.email}
          </a>{" "}
          or WhatsApp {site.phoneDisplay}.
        </p>
      </noscript>
    </form>
  );
}
