import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceVisual } from "@/components/illustrations/ServiceVisual";
import { links, services, type ServiceKind } from "@/content/site";

/** Internal links to the other two disciplines plus a combined-solution prompt. */
export function RelatedServices({
  current,
  intro,
}: {
  current: ServiceKind;
  intro: string;
}) {
  const id = `related-${current}`;
  const others = services.filter((s) => s.kind !== current);

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="border-t border-line py-24 lg:py-28"
    >
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id={`${id}-title`}
            eyebrow="Explore more"
            title="Better together"
            className="lg:col-span-7"
          />
          <p className="max-w-md text-[16.5px] leading-relaxed text-ink-500 lg:col-span-5 lg:justify-self-end">
            {intro}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {others.map((s, i) => (
            <Reveal key={s.slug} delay={i * 90}>
              <Link href={s.href} className="group block">
                <ServiceVisual kind={s.kind} className="aspect-[16/10]" />
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-electric-600">
                      {s.tag}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.015em] text-navy-900">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-500">
                      {s.short}
                    </p>
                  </div>
                  <span className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-navy-900 transition-all duration-300 group-hover:border-electric-600 group-hover:bg-electric-600 group-hover:text-white">
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}

          <Reveal delay={180}>
            <div className="relative isolate flex h-full min-h-72 flex-col justify-between overflow-hidden rounded-2xl bg-mist-50 p-8 ring-1 ring-inset ring-line">
              <div
                aria-hidden
                className="absolute -right-20 -top-20 -z-10 size-64 rounded-full bg-[radial-gradient(circle,rgb(124_77_255/0.18),transparent_65%)]"
              />
              <div>
                <p className="font-display text-2xl font-semibold leading-snug tracking-[-0.015em] text-navy-900">
                  Need more than one service?
                </p>
                <p className="mt-4 text-[15.5px] leading-relaxed text-ink-500">
                  Combine staffing, marketing and technology into one
                  coordinated plan, with one team accountable for delivery.
                </p>
              </div>
              <Link
                href={links.contact}
                className="group mt-8 inline-flex items-center gap-2 font-semibold text-navy-900"
              >
                Plan a combined solution
                <ArrowRight
                  aria-hidden
                  className="size-4 text-electric-600 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
