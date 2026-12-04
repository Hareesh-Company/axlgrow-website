import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { approach } from "@/content/site";

export function Approach({ id = "approach" }: { id?: string }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-mist-50 py-24 lg:py-32"
    >
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">Our approach</Eyebrow>
          <h2
            id={`${id}-title`}
            className="text-h2 mt-6 font-display font-semibold text-navy-900"
          >
            A clear path from first conversation to lasting results
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[16.5px] leading-relaxed text-ink-500">
            A simple, transparent process, so you always know what happens next
            and why.
          </p>
        </Reveal>

        <Reveal className="relative mt-16 lg:mt-24">
          {/* Connecting line: horizontal on desktop, vertical on mobile */}
          <div
            aria-hidden
            className="absolute left-7 right-7 top-7 hidden h-px bg-line lg:block"
          >
            <div className="line-fill bg-brand-gradient h-full origin-left" />
          </div>
          <div
            aria-hidden
            className="absolute bottom-10 left-7 top-7 w-px bg-line lg:hidden"
          >
            <div className="line-fill-y bg-brand-gradient h-full w-full origin-top" />
          </div>

          <ol className="relative grid gap-12 lg:grid-cols-4 lg:gap-8">
            {approach.map((step, i) => (
              <li key={step.title} className="relative pl-20 lg:pl-0">
                <span className="absolute left-0 top-0 flex size-14 items-center justify-center rounded-full border border-line bg-white text-electric-600 shadow-[0_10px_30px_-14px_rgb(31_91_255/0.5)] lg:relative">
                  <step.icon aria-hidden className="size-6" />
                  <span className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full bg-navy-900 font-display text-[11px] font-semibold text-white">
                    {i + 1}
                  </span>
                </span>

                <div className="relative lg:mt-10">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-2 right-0 select-none font-display text-[56px] font-semibold leading-none text-transparent [-webkit-text-stroke:1px_#D3DAE6] lg:-top-4"
                  >
                    0{i + 1}
                  </span>
                  <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-electric-600">
                    Step 0{i + 1}
                  </p>
                  <h3 className="mt-3 pr-16 font-display text-xl font-semibold leading-snug tracking-[-0.01em] text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-ink-500">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
