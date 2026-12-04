import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { links, values } from "@/content/site";

export function WhyAxlgrow() {
  return (
    <section
      aria-labelledby="why-title"
      className="relative isolate overflow-hidden bg-navy-900 py-24 text-white lg:py-32"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
        <div className="absolute -right-40 -top-40 size-[36rem] rounded-full bg-violet-500/20 blur-[120px]" />
        <div className="absolute -bottom-48 -left-32 size-[30rem] rounded-full bg-electric-600/25 blur-[120px]" />
      </div>

      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <Eyebrow tone="dark">Why AXLGROW</Eyebrow>
          <h2
            id="why-title"
            className="text-h2 mt-6 font-display font-semibold"
          >
            Built on principles that put your business first.
          </h2>
          <p className="mt-6 max-w-sm text-[16.5px] leading-relaxed text-white/65">
            These commitments shape how we build teams, how we work and how we
            measure success, with every client from day one.
          </p>
          <Button href={links.contact} variant="light" className="mt-10">
            Let&apos;s Talk
          </Button>
        </Reveal>

        <ul className="grid border-l border-t border-white/10 sm:grid-cols-2 lg:col-span-8">
          {values.map((v, i) => (
            <Reveal
              as="li"
              key={v.title}
              delay={(i % 2) * 90}
              className="group relative border-b border-r border-white/10 p-8 transition-colors duration-300 hover:bg-white/[0.03] lg:p-10"
            >
              <div className="flex items-start justify-between">
                <span className="relative flex size-12 items-center justify-center rounded-lg bg-white/[0.05] ring-1 ring-inset ring-white/10 transition-all duration-300 group-hover:bg-electric-600/20 group-hover:ring-electric-400/50">
                  <v.icon aria-hidden className="size-[22px] text-cyan-400" />
                </span>
                <span
                  aria-hidden
                  className="font-display text-sm font-medium text-white/55"
                >
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-8 font-display text-xl font-semibold tracking-[-0.01em]">
                {v.title}
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-white/60">
                {v.text}
              </p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
