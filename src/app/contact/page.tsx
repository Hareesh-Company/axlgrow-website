import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowUpRight,
  Building2,
  ClipboardCheck,
  Mail,
  MapPin,
  MessageSquareText,
  PhoneCall,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactFormFromQuery } from "@/components/forms/ContactFormFromQuery";
import { links, services, site } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const path = "/contact";
const crumbs = [
  { label: "Home", href: "/" },
  { label: "Contact Us", href: path },
];

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact AXLGROW Technologies in Dubai about staff management, digital marketing or IT services. Send an enquiry, email axlgrowtech@gmail.com or WhatsApp +971 54 736 0519.",
  path,
});

const nextSteps = [
  {
    icon: ClipboardCheck,
    title: "We review your enquiry",
    text: "Your message goes straight to our team, who review your requirements.",
  },
  {
    icon: PhoneCall,
    title: "We get in touch",
    text: "We contact you by email, phone or WhatsApp to understand your needs in more detail.",
  },
  {
    icon: MessageSquareText,
    title: "You receive a recommendation",
    text: "We share a tailored approach and a clear quote, with no obligation.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <section
        aria-labelledby="contact-page-title"
        className="relative isolate overflow-hidden pb-14 pt-32 lg:pb-20 lg:pt-40"
      >
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_30%_0%,black,transparent_75%)]" />
          <div className="animate-drift absolute -right-32 -top-32 size-[30rem] rounded-full bg-[radial-gradient(circle,rgb(124_77_255/0.12),transparent_65%)]" />
        </div>
        <Container>
          <Breadcrumbs items={crumbs} className="animate-rise" />
          <h1
            id="contact-page-title"
            className="animate-rise text-display mt-8 max-w-3xl font-display font-semibold text-navy-900 [animation-delay:80ms]"
          >
            Let&apos;s talk about{" "}
            <span className="text-gradient">your business.</span>
          </h1>
          <p className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-ink-500 [animation-delay:160ms]">
            Whether you need skilled people, a stronger digital presence or
            better technology, tell us what you&apos;re working on. Send an
            enquiry below, or reach us directly by email or WhatsApp.
          </p>
        </Container>
      </section>

      <section
        aria-label="Contact details and enquiry form"
        className="pb-24 lg:pb-32"
      >
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact details */}
          <aside className="order-last lg:order-none lg:col-span-4">
            <div className="relative isolate overflow-hidden rounded-2xl bg-navy-900 p-8 text-white lg:sticky lg:top-28">
              <div
                aria-hidden
                className="absolute -right-20 -top-20 -z-10 size-64 rounded-full bg-electric-600/35 blur-[80px]"
              />
              <div
                aria-hidden
                className="bg-grid-light absolute inset-0 -z-10 opacity-50"
              />
              <h2 className="font-display text-xl font-semibold">
                Contact details
              </h2>
              <dl className="mt-8 space-y-6">
                {[
                  { icon: Building2, label: "Company", value: site.name },
                  { icon: MapPin, label: "Location", value: "Dubai, UAE" },
                ].map((d) => (
                  <div key={d.label} className="flex gap-4">
                    <dt className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-cyan-400">
                      <d.icon aria-hidden className="size-[18px]" />
                      <span className="sr-only">{d.label}</span>
                    </dt>
                    <dd>
                      <span className="block text-[12.5px] font-medium text-white/55">
                        {d.label}
                      </span>
                      <span className="block text-[15.5px] font-semibold">
                        {d.value}
                      </span>
                    </dd>
                  </div>
                ))}
                <div className="flex gap-4">
                  <dt className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-cyan-400">
                    <Mail aria-hidden className="size-[18px]" />
                    <span className="sr-only">Email</span>
                  </dt>
                  <dd className="min-w-0">
                    <span className="block text-[12.5px] font-medium text-white/55">
                      Email
                    </span>
                    <a
                      href={links.email}
                      className="block break-all text-[15.5px] font-semibold underline-offset-4 hover:underline"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-cyan-400">
                    <WhatsAppIcon className="size-[18px]" />
                    <span className="sr-only">WhatsApp</span>
                  </dt>
                  <dd>
                    <span className="block text-[12.5px] font-medium text-white/55">
                      WhatsApp
                    </span>
                    <a
                      href={links.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[15.5px] font-semibold underline-offset-4 hover:underline"
                    >
                      {site.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-10 space-y-3">
                <a
                  href={links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-2.5 rounded-md bg-[#1faa53] text-[15px] font-semibold text-white transition-colors hover:bg-[#1a9147]"
                >
                  <WhatsAppIcon className="size-[18px]" />
                  Chat on WhatsApp
                </a>
                <a
                  href={links.email}
                  className="flex h-12 w-full items-center justify-center gap-2.5 rounded-md text-[15px] font-semibold text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/5"
                >
                  <Mail aria-hidden className="size-[18px]" />
                  Email us
                </a>
              </div>

              <div className="mt-10 border-t border-white/10 pt-8">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  Our services
                </p>
                <ul className="mt-4 space-y-1">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={s.href}
                        className="group flex items-center justify-between rounded-md py-2 text-[15px] text-white/80 transition-colors hover:text-white"
                      >
                        <span className="flex items-center gap-3">
                          <s.icon
                            aria-hidden
                            className="size-4 text-cyan-400"
                          />
                          {s.title}
                        </span>
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 opacity-50 transition-opacity group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          {/* Enquiry form */}
          <div className="lg:col-span-8">
            <div
              id="contact-form"
              className="scroll-mt-28 rounded-2xl border border-line bg-white p-6 shadow-[0_40px_80px_-50px_rgb(11_26_58/0.35)] sm:p-10"
            >
              <h2 className="font-display text-2xl font-semibold text-navy-900">
                Send us an enquiry
              </h2>
              <p className="mt-2 text-[15.5px] text-ink-500">
                Fields marked <span className="text-red-500">*</span> are
                required.
              </p>
              <div className="mt-8">
                <Suspense fallback={<ContactForm />}>
                  <ContactFormFromQuery />
                </Suspense>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="next-title"
        className="bg-mist-50 py-24 lg:py-28"
      >
        <Container>
          <Reveal>
            <SectionHeading
              id="next-title"
              eyebrow="What happens next"
              title="Simple from the first message"
              align="center"
            />
          </Reveal>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {nextSteps.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 90}
                className="rounded-2xl bg-white p-8 ring-1 ring-inset ring-line"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-electric-50 text-electric-600">
                    <s.icon aria-hidden className="size-6" />
                  </span>
                  <span
                    aria-hidden
                    data-num={`0${i + 1}`}
                    className="font-display text-3xl font-semibold text-mist-100 before:content-[attr(data-num)]"
                  />
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold text-navy-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-ink-500">
                  {s.text}
                </p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
