# AXLGROW Technologies: corporate website

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4

## Getting started

```bash
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev                     # http://localhost:3000
```

Production build: `pnpm build && pnpm start`.

## Enquiry form delivery

Enquiries from `/contact` and from each service page are validated in the browser
**and** on the server (`src/app/api/contact/route.ts`), then emailed to
`CONTACT_TO_EMAIL`. Credentials live only in server-side environment variables.

| Provider | Variables | Notes |
| --- | --- | --- |
| **Resend** (preferred) | `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` | Verify your domain in Resend to send from your own address. Without a verified domain Resend only delivers to the email that owns the Resend account. |
| **SMTP** (e.g. Gmail) | `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | For Gmail: `smtp.gmail.com`, port `465`, an [App Password](https://support.google.com/accounts/answer/185833) as `SMTP_PASS`. |

If no provider is configured, the form **does not pretend to succeed**: it shows
an error and offers WhatsApp/email instead, and the server logs a configuration warning.

Spam protection: hidden honeypot field, minimum fill time and a per-instance rate
limit (5 enquiries per 10 minutes per IP). For multi-instance hosting, replace
`src/lib/rate-limit.ts` with a shared store such as Upstash Redis.

## Where things live

| Path | Purpose |
| --- | --- |
| `src/content/site.ts` | Company details, links, navigation, services |
| `src/content/pages/*` | Page copy (About, service pages, FAQs) |
| `src/components/ui` | Basic building blocks (Button, Container, Logo, …) |
| `src/components/sections` | Reusable page sections (Hero, FAQ, CTA, …) |
| `src/components/pages/*` | Page-specific sections |
| `src/components/forms` | Contact form |
| `src/lib` | Validation schema, email delivery, SEO helpers, OG images |

## Before launch

- Set `NEXT_PUBLIC_SITE_URL` to the live domain.
- Configure an email provider and send a test enquiry.
- Add real social profile URLs to `site.socials` (the footer only shows what's listed).
