import "server-only";
import nodemailer from "nodemailer";
import { serviceLabel, type ContactInput } from "@/lib/contact";

/**
 * Enquiry delivery. Credentials come only from server-side environment variables
 * and are never sent to the browser.
 *
 *  - RESEND_API_KEY set     → sends through the Resend HTTP API
 *  - otherwise SMTP_HOST set → sends through SMTP (e.g. Gmail with an app password)
 *  - neither                 → throws EmailNotConfiguredError (the form shows an honest error)
 */

export class EmailNotConfiguredError extends Error {
  constructor() {
    super("No email delivery provider is configured.");
    this.name = "EmailNotConfiguredError";
  }
}

export function emailProvider(): "resend" | "smtp" | null {
  if (process.env.RESEND_API_KEY) return "resend";
  if (process.env.SMTP_HOST) return "smtp";
  return null;
}

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );

/** Strips line breaks so user input can never inject extra email headers. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

function buildMessage(e: ContactInput) {
  const service = serviceLabel(e.service);
  const subject = oneLine(`[Website enquiry] ${service}: ${e.subject}`).slice(
    0,
    200,
  );
  const rows: [string, string][] = [
    ["Name", e.fullName],
    ["Company", e.companyName || "—"],
    ["Email", e.email],
    ["Phone", e.phone || "—"],
    ["Service", service],
    ["Subject", e.subject],
  ];

  const text = [
    "New enquiry from the AXLGROW Technologies website",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message:",
    e.message,
  ].join("\n");

  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#f6f8fb;font-family:Arial,Helvetica,sans-serif;color:#2a3346">
  <table role="presentation" width="100%" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e7ef;border-radius:12px;overflow:hidden">
    <tr><td style="background:#0b1a3a;padding:20px 28px;color:#ffffff;font-size:16px;font-weight:bold">New website enquiry · ${escapeHtml(service)}</td></tr>
    <tr><td style="padding:24px 28px">
      <table role="presentation" width="100%" style="border-collapse:collapse;font-size:14px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px 0;color:#5b6478;width:110px;vertical-align:top">${k}</td><td style="padding:8px 0;color:#0b1a3a;font-weight:600">${escapeHtml(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <p style="margin:20px 0 8px;color:#5b6478;font-size:13px;text-transform:uppercase;letter-spacing:.08em">Message</p>
      <div style="white-space:pre-wrap;font-size:15px;line-height:1.6;color:#2a3346">${escapeHtml(e.message)}</div>
    </td></tr>
    <tr><td style="padding:16px 28px;border-top:1px solid #e2e7ef;font-size:12px;color:#5b6478">Reply directly to this email to respond to ${escapeHtml(e.fullName)}.</td></tr>
  </table></body></html>`;

  return { subject, text, html };
}

export async function sendEnquiryEmail(enquiry: ContactInput): Promise<void> {
  const provider = emailProvider();
  const to = process.env.CONTACT_TO_EMAIL;
  if (!provider || !to) throw new EmailNotConfiguredError();

  const { subject, text, html } = buildMessage(enquiry);
  const from = process.env.CONTACT_FROM_EMAIL;
  const replyTo = oneLine(enquiry.email);

  if (provider === "resend") {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: from || "AXLGROW Website <onboarding@resend.dev>",
        to: to.split(",").map((s) => s.trim()),
        reply_to: replyTo,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(
        `Resend responded ${res.status}: ${detail.slice(0, 300)}`,
      );
    }
    return;
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE
      ? process.env.SMTP_SECURE === "true"
      : port === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      : undefined,
    connectionTimeout: 15_000,
  });
  await transport.sendMail({
    from: from || process.env.SMTP_USER || to,
    to,
    replyTo,
    subject,
    text,
    html,
  });
}
