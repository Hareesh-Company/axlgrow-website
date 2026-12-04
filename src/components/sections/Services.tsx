import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceVisual } from "@/components/illustrations/ServiceVisual";
import { services } from "@/content/site";
import { cn } from "@/lib/cn";

export function Services({ id = "services" }: { id?: string }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="pb-12 pt-24 lg:pb-16 lg:pt-32"
    >
      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Our services</Eyebrow>
            <h2
              id={`${id}-title`}
              className="text-h2 mt-6 font-display font-semibold text-navy-900"
            >
              Three disciplines.
              <br />
              One accountable partner.
            </h2>
          </div>
          <p className="max-w-md text-[16.5px] leading-relaxed text-ink-500 lg:col-span-5 lg:justify-self-end">
            Use a single service or combine all three. Each works well on its
            own and even better together, with one team responsible for the
            results.
          </p>
        </Reveal>

        <div className="mt-16 border-t border-line lg:mt-20">
          {services.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal
                as="article"
                key={s.slug}
                className="group relative grid gap-10 border-b border-line py-14 lg:grid-cols-12 lg:gap-16 lg:py-20"
              >
                {/* Gradient accent that draws in on hover */}
                <span
                  aria-hidden
                  className="bg-brand-gradient absolute -top-px left-0 h-[2px] w-full origin-left scale-x-0 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />

                <div className={cn("lg:col-span-5", flip && "lg:order-last")}>
                  <ServiceVisual kind={s.kind} />
                </div>

                <div className="flex flex-col justify-center lg:col-span-7">
                  <div className="flex items-center gap-4">
                    <span className="font-display text-sm font-semibold text-electric-600">
                      0{i + 1}
                    </span>
                    <span aria-hidden className="h-px w-10 bg-line" />
                    <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-500">
                      <s.icon aria-hidden className="size-4 text-navy-900" />
                      {s.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[clamp(1.75rem,1.4rem+1.3vw,2.4rem)] font-semibold leading-tight tracking-[-0.02em] text-navy-900">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-500">
                    {s.description}
                  </p>

                  <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
                    {s.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-3 border-t border-line py-3.5 text-[15px] font-medium text-ink-700"
                      >
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-electric-50 text-electric-600">
                          <Check
                            aria-hidden
                            className="size-3"
                            strokeWidth={3}
                          />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={s.href}
                    className="group/link mt-9 inline-flex w-fit items-center gap-3 font-semibold text-navy-900"
                  >
                    Explore More
                    <span className="sr-only"> about {s.title}</span>
                    <span className="flex size-9 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover/link:border-electric-600 group-hover/link:bg-electric-600 group-hover/link:text-white">
                      <ArrowRight
                        aria-hidden
                        className="size-4 transition-transform group-hover/link:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
