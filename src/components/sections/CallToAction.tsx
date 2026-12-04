import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { links, site } from "@/content/site";

export function CallToAction({ id = "contact" }: { id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 lg:py-28">
      <Container>
        <Reveal className="relative isolate overflow-hidden rounded-3xl bg-navy-900 px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
          {/* Decoration */}
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="bg-grid-light absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
            <div className="absolute -right-24 top-1/2 size-[30rem] -translate-y-1/2 rounded-full bg-electric-600/30 blur-[110px]" />
            <div className="absolute -left-20 -top-28 size-80 rounded-full bg-violet-500/20 blur-[100px]" />
            <svg
              viewBox="0 0 600 400"
              className="absolute -right-32 top-1/2 hidden w-[760px] -translate-y-1/2 md:block"
              fill="none"
            >
              <ellipse
                cx="300"
                cy="200"
                rx="280"
                ry="90"
                transform="rotate(-18 300 200)"
                stroke="url(#cta-orbit)"
                strokeWidth="2.5"
              />
              <ellipse
                cx="300"
                cy="200"
                rx="220"
                ry="62"
                transform="rotate(-18 300 200)"
                stroke="#fff"
                strokeOpacity="0.08"
              />
            </svg>
          </div>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Eyebrow tone="dark">Let&apos;s work together</Eyebrow>
              <h2
                id={`${id}-title`}
                className="text-h2 mt-6 max-w-xl font-display font-semibold text-white"
              >
                Ready to Take Your Business Forward?
              </h2>
              <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/65">
                Tell us about your goals and challenges. We&apos;ll come back
                with a clear, tailored recommendation for your business, with no
                obligation.
              </p>
            </div>

            <div className="lg:col-span-5 lg:justify-self-end">
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button href={links.enquiry} size="lg" className="lg:w-72">
                  Send an Enquiry
                </Button>
                <Button
                  href={links.whatsapp}
                  size="lg"
                  variant="outline-light"
                  className="lg:w-72"
                  icon={<WhatsAppIcon className="size-[18px] text-[#25D366]" />}
                >
                  Chat on WhatsApp
                </Button>
              </div>
              <dl className="mt-8 space-y-3 text-[15px]">
                <div className="flex items-center gap-3 text-white/70">
                  <dt>
                    <Mail
                      aria-label="Email"
                      className="size-[18px] text-electric-400"
                    />
                  </dt>
                  <dd>
                    <a
                      href={links.email}
                      className="transition-colors hover:text-white"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center gap-3 text-white/70">
                  <dt>
                    <span className="sr-only">WhatsApp</span>
                    <WhatsAppIcon className="size-[18px] text-electric-400" />
                  </dt>
                  <dd>
                    <a
                      href={links.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-white"
                    >
                      {site.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
