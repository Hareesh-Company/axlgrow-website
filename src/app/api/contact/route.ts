import { NextResponse } from "next/server";
import {
  contactSchema,
  toFieldErrors,
  type ContactResponse,
} from "@/lib/contact";
import { EmailNotConfiguredError, sendEnquiryEmail } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";

const MIN_FILL_TIME_MS = 2500;

function json(body: ContactResponse, status: number) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== "object") throw new Error("Invalid body");
  } catch {
    return json(
      { ok: false, code: "bad_request", message: "Invalid request." },
      400,
    );
  }

  // Spam traps: a hidden field humans never fill, and a minimum time on the form.
  // Bots are told "ok" so they don't adapt; nothing is sent.
  const startedAt = Number(body.startedAt);
  if (
    body.website ||
    (Number.isFinite(startedAt) && Date.now() - startedAt < MIN_FILL_TIME_MS)
  ) {
    return json({ ok: true }, 200);
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (!rateLimit(ip)) {
    return json(
      {
        ok: false,
        code: "rate_limited",
        message:
          "You've sent several enquiries in a short time. Please wait a few minutes or contact us on WhatsApp.",
      },
      429,
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      {
        ok: false,
        code: "validation",
        fieldErrors: toFieldErrors(parsed.error),
      },
      422,
    );
  }

  try {
    await sendEnquiryEmail(parsed.data);
    return json({ ok: true }, 200);
  } catch (err) {
    if (err instanceof EmailNotConfiguredError) {
      console.error(
        "[contact] Enquiry not sent: email delivery is not configured. See .env.example.",
      );
      return json(
        {
          ok: false,
          code: "not_configured",
          message:
            "Our online form is temporarily unavailable, so your message was not sent.",
        },
        503,
      );
    }
    console.error("[contact] Email delivery failed:", err);
    return json(
      {
        ok: false,
        code: "delivery_failed",
        message:
          "We couldn't send your message due to a technical problem, so it was not delivered.",
      },
      502,
    );
  }
}
