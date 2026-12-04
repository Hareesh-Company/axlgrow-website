import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ArchitectureVisual } from "@/components/illustrations/ArchitectureVisual";
import { ServiceExplorer } from "@/components/pages/it/ServiceExplorer";
import { itPage } from "@/content/pages/it-services";

export function ItHero({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <section aria-labelledby="it-page-title" className="pb-6 pt-24 lg:pt-28">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-navy-900 px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_75%_40%,black,transparent_75%)]" />
            <div className="animate-drift absolute -right-24 -top-24 size-[32rem] rounded-full bg-electric-600/30 blur-[120px]" />
            <div className="absolute -bottom-40 left-1/4 size-[28rem] rounded-full bg-violet-500/20 blur-[120px]" />
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <Breadcrumbs
                items={crumbs}
                tone="dark"
                className="animate-rise"
              />
              <p className="animate-rise mt-8 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-cyan-400 [animation-delay:60ms]">
                IT Services
              </p>
              <h1
                id="it-page-title"
                className="animate-rise text-display mt-4 font-display font-semibold text-white [animation-delay:100ms]"
              >
                Technology that scales with{" "}
                <span className="text-gradient">your ambition.</span>
              </h1>
              <p className="animate-rise mt-7 max-w-[34rem] text-lg leading-relaxed text-white/65 [animation-delay:160ms]">
                AXLGROW is your technology solutions partner. We design, build
                and integrate software, apps, cloud infrastructure, automation
                and AI that make your business faster, smarter and ready to
                grow.
              </p>
              <div className="animate-rise mt-10 flex flex-col gap-3 [animation-delay:220ms] sm:flex-row">
                <Button href="#it-enquiry" size="lg">
                  Discuss your project
                </Button>
                <Button
                  href="#it-services"
                  size="lg"
                  variant="outline-light"
                  arrow={false}
                >
                  Explore IT services
                </Button>
              </div>
            </div>
            <div className="animate-rise [animation-delay:200ms] lg:col-span-6">
              <ArchitectureVisual />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ItOutcomes() {
  return (
    <section aria-labelledby="outcomes-title" className="py-24 lg:py-28">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="outcomes-title"
            eyebrow="What technology should deliver"
            title="Built for transformation, efficiency and scale"
            className="lg:col-span-7"
          />
          <p className="max-w-md text-[16.5px] leading-relaxed text-ink-500 lg:col-span-5 lg:justify-self-end">
            Every solution we build is measured against four outcomes that
            matter to your business, not just whether the code works.
          </p>
        </Reveal>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4">
          {itPage.outcomes.map((o, i) => (
            <Reveal
              key={o.title}
              delay={i * 80}
              className="group border-t border-line py-8 sm:pr-8 lg:border-l lg:border-t-0 lg:px-8 lg:py-2 lg:first:border-l-0 lg:first:pl-0"
            >
              <span className="relative flex size-12 items-center justify-center">
                <span className="bg-brand-gradient absolute inset-0 rounded-full opacity-15 transition-opacity group-hover:opacity-30" />
                <o.icon
                  aria-hidden
                  className="relative size-[22px] text-electric-600"
                />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-navy-900">
                {o.title}
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink-500">
                {o.text}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ItServices() {
  return (
    <section
      id="it-services"
      aria-labelledby="it-services-title"
      className="bg-mist-50 py-24 lg:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="it-services-title"
            eyebrow="Our IT services"
            title="Seven ways we put technology to work for you"
            text="Select a service to see typical use cases and what's included."
          />
        </Reveal>
        <Reveal className="mt-14" delay={80}>
          <ServiceExplorer />
        </Reveal>
      </Container>
    </section>
  );
}

export function DeliveryPipeline() {
  const steps = itPage.lifecycle;
  return (
    <section aria-labelledby="pipeline-title" className="py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            id="pipeline-title"
            eyebrow="How we deliver"
            title="From idea to live product, step by step"
            align="center"
          />
        </Reveal>
        <Reveal className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-6 hidden h-px bg-line lg:block"
          >
            <div className="line-fill bg-brand-gradient h-full origin-left" />
          </div>
          <ol className="relative grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
            {steps.map((s, i) => (
              <li key={s.title} className="text-center">
                <span className="mx-auto flex size-12 items-center justify-center rounded-xl border border-line bg-white text-electric-600 shadow-[0_10px_24px_-14px_rgb(31_91_255/0.5)]">
                  <s.icon aria-hidden className="size-5" />
                </span>
                <p className="mt-5 font-mono text-[11.5px] font-medium text-ink-500">
                  step_0{i + 1}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-navy-900">
                  {s.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[13rem] text-[14px] leading-relaxed text-ink-500">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}

export function EngineeringPrinciples() {
  return (
    <section
      aria-labelledby="principles-title"
      className="bg-mist-50 py-24 lg:py-32"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            id="principles-title"
            eyebrow="How we build"
            title="Engineering principles you can rely on"
            text="Good technology is not only about features. It's about building something secure, dependable and easy to evolve."
          />
          <Terminal />
        </Reveal>
        <div className="grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:col-span-7">
          {itPage.principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="bg-white p-8">
              <span className="flex size-11 items-center justify-center rounded-lg bg-navy-900 text-cyan-400">
                <p.icon aria-hidden className="size-5" />
              </span>
              <h3 className="mt-6 font-display text-lg font-semibold text-navy-900">
                {p.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-500">
                {p.text}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Terminal() {
  return (
    <div
      aria-hidden
      className="mt-10 overflow-hidden rounded-xl bg-navy-900 font-mono text-[12.5px] leading-[1.8] shadow-[0_30px_60px_-30px_rgb(11_26_58/0.6)]"
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
      </div>
      <div className="px-5 py-4 text-white/75">
        <p>
          <span className="text-cyan-400">$</span> run checks
        </p>
        <p>
          <span className="text-emerald-400">✓</span> security review
        </p>
        <p>
          <span className="text-emerald-400">✓</span> automated tests
        </p>
        <p>
          <span className="text-emerald-400">✓</span> performance budget
        </p>
        <p>
          <span className="text-violet-400">→</span> ready to deploy
          <span className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 animate-pulse bg-white/70" />
        </p>
      </div>
    </div>
  );
}
