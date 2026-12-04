import Link from "next/link";
import { ArrowRight, Check, Compass, Target } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { BrandPanel } from "@/components/illustrations/BrandPanel";
import { ServiceVisual } from "@/components/illustrations/ServiceVisual";
import { aboutPage } from "@/content/pages/about";
import { links, services } from "@/content/site";

export function AboutHero({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <section
      aria-labelledby="about-page-title"
      className="relative isolate overflow-hidden pb-24 pt-32 lg:pb-32 lg:pt-40"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_20%_20%,black,transparent_75%)]" />
        <div className="animate-drift absolute -left-40 top-20 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(31_91_255/0.12),transparent_65%)]" />
      </div>
      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Breadcrumbs items={crumbs} className="animate-rise" />
          <p className="animate-rise mt-8 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-electric-600 [animation-delay:60ms]">
            About AXLGROW Technologies
          </p>
          <h1
            id="about-page-title"
            className="animate-rise text-display mt-4 max-w-2xl font-display font-semibold text-navy-900 [animation-delay:100ms]"
          >
            One partner for people, marketing{" "}
            <span className="text-gradient">and technology.</span>
          </h1>
          <p className="animate-rise mt-7 max-w-xl text-lg leading-relaxed text-ink-500 [animation-delay:160ms]">
            AXLGROW Technologies is a Dubai-based business solutions and
            technology company. We bring workforce management, digital marketing
            and IT services together so businesses can build stronger teams,
            reach more customers and operate more efficiently, all with a single
            trusted partner.
          </p>
          <div className="animate-rise mt-10 flex flex-col gap-3 [animation-delay:220ms] sm:flex-row">
            <Button href={links.contact} size="lg">
              Work with us
            </Button>
            <Button
              href="#divisions"
              size="lg"
              variant="secondary"
              arrow={false}
            >
              Our divisions
            </Button>
          </div>
        </div>
        <div className="animate-rise [animation-delay:200ms] lg:col-span-5">
          <BrandPanel />
        </div>
      </Container>
    </section>
  );
}

export function WhoWeAre() {
  return (
    <section aria-labelledby="who-title" className="bg-mist-50 py-24 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <SectionHeading
            eyebrow="Who we are"
            id="who-title"
            title="Built to make growth simpler"
          />
          <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-ink-500">
            <p>
              Growing a business means solving many problems at once: finding
              the right people, being visible to the right customers and running
              operations on technology that keeps up. Too often, that means
              juggling separate agencies, recruiters and developers who never
              talk to each other.
            </p>
            <p>
              AXLGROW was created to change that. From our base in Dubai, we
              combine three specialist divisions (Staff Management, Digital
              Marketing and IT Services) into one coordinated partner. Whether
              you need a single service or all three, you get one team that
              understands your business and is accountable for results.
            </p>
            <p>
              We work with startups taking their first steps, SMEs ready to
              scale and established organisations modernising how they work,
              across industries and markets.
            </p>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={100}>
          <div className="rounded-2xl border border-line bg-white p-8 shadow-[0_30px_60px_-40px_rgb(11_26_58/0.3)]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-500">
              At a glance
            </p>
            <dl className="mt-6 divide-y divide-line">
              {aboutPage.glance.map(([k, v]) => (
                <div key={k} className="py-4 first:pt-0 last:pb-0">
                  <dt className="text-[13px] font-medium text-ink-500">{k}</dt>
                  <dd className="mt-1 font-display text-[17px] font-semibold text-navy-900">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function MissionVision() {
  return (
    <section aria-label="Mission and vision" className="py-24 lg:py-32">
      <Container className="grid gap-6 lg:grid-cols-2">
        <Reveal className="relative overflow-hidden rounded-3xl border border-line bg-white p-8 sm:p-12">
          <span
            aria-hidden
            className="bg-brand-gradient absolute inset-y-0 left-0 w-1"
          />
          <span className="flex size-12 items-center justify-center rounded-xl bg-electric-50 text-electric-600">
            <Target aria-hidden className="size-6" />
          </span>
          <h2 className="mt-8 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-electric-600">
            Our mission
          </h2>
          <p className="mt-4 font-display text-[clamp(1.4rem,1.1rem+1.1vw,2rem)] font-medium leading-snug tracking-[-0.015em] text-navy-900">
            {aboutPage.mission}
          </p>
        </Reveal>
        <Reveal
          delay={100}
          className="relative isolate overflow-hidden rounded-3xl bg-navy-900 p-8 text-white sm:p-12"
        >
          <div
            aria-hidden
            className="absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-violet-500/30 blur-[90px]"
          />
          <div
            aria-hidden
            className="bg-grid-light absolute inset-0 -z-10 opacity-60"
          />
          <span className="flex size-12 items-center justify-center rounded-xl bg-white/10 text-cyan-400">
            <Compass aria-hidden className="size-6" />
          </span>
          <h2 className="mt-8 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-cyan-400">
            Our vision
          </h2>
          <p className="mt-4 font-display text-[clamp(1.4rem,1.1rem+1.1vw,2rem)] font-medium leading-snug tracking-[-0.015em]">
            {aboutPage.vision}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

export function TaglineMeaning() {
  return (
    <section
      aria-labelledby="tagline-title"
      className="relative isolate overflow-hidden bg-navy-900 py-24 text-white lg:py-28"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute -bottom-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-electric-600/25 blur-[120px]" />
      </div>
      <Container>
        <Reveal>
          <SectionHeading
            id="tagline-title"
            tone="dark"
            eyebrow="What drives us"
            title="Innovate. Elevate. Grow."
            text="Our tagline sums up what we aim to do for every business we work with."
            align="center"
          />
        </Reveal>
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-3">
          {aboutPage.tagline.map((t, i) => (
            <Reveal
              key={t.word}
              delay={i * 90}
              className="bg-navy-900 p-8 lg:p-12"
            >
              <span
                aria-hidden
                className="font-display text-sm font-medium text-white/55"
              >
                0{i + 1}
              </span>
              <p className="text-gradient mt-4 font-display text-5xl font-semibold tracking-[-0.03em] lg:text-6xl">
                {t.word}
              </p>
              <p className="mt-6 text-[15.5px] leading-relaxed text-white/65">
                {t.text}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CoreValues() {
  return (
    <section aria-labelledby="values-title" className="py-24 lg:py-32">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="values-title"
            eyebrow="Our core values"
            title="The principles behind every decision"
            className="lg:col-span-7"
          />
          <p className="max-w-md text-[16.5px] leading-relaxed text-ink-500 lg:col-span-5 lg:justify-self-end">
            Six values that guide how we treat clients, candidates and each
            other.
          </p>
        </Reveal>
        <ul className="mt-16 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {aboutPage.values.map((v, i) => (
            <Reveal
              as="li"
              key={v.title}
              delay={(i % 3) * 80}
              className="group border-b border-r border-line p-8 transition-colors duration-300 hover:bg-mist-50 lg:p-10"
            >
              <div className="flex items-center justify-between">
                <v.icon
                  aria-hidden
                  className="size-7 text-electric-600"
                  strokeWidth={1.6}
                />
                <span
                  aria-hidden
                  className="font-display text-sm font-semibold text-ink-500"
                >
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-10 font-display text-2xl font-semibold tracking-[-0.015em] text-navy-900">
                {v.title}
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink-500">
                {v.text}
              </p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function BusinessApproach() {
  return (
    <section
      aria-labelledby="biz-approach-title"
      className="bg-mist-50 py-24 lg:py-32"
    >
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <SectionHeading
            id="biz-approach-title"
            eyebrow="Our approach to business"
            title="How we work with every client"
            text="Our approach is simple and consistent, whichever division you work with."
          />
        </Reveal>
        <ol className="lg:col-span-7">
          {aboutPage.approach.map((a, i) => (
            <Reveal
              as="li"
              key={a.title}
              className="relative flex gap-6 border-t border-line py-10 first:border-t-0 first:pt-0 sm:gap-10"
            >
              <span className="text-gradient font-display text-5xl font-semibold leading-none tracking-[-0.03em] sm:text-6xl">
                0{i + 1}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-navy-900 sm:text-2xl">
                  {a.title}
                </h3>
                <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-ink-500">
                  {a.text}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function Divisions() {
  return (
    <section
      id="divisions"
      aria-labelledby="divisions-title"
      className="scroll-mt-20 py-24 lg:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="divisions-title"
            eyebrow="Our divisions"
            title="Three specialist divisions, one company"
            text="Each division has its own expertise. Together, they give you a complete set of business solutions."
            align="center"
          />
        </Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          {services.map((s, i) => (
            <Reveal
              as="article"
              key={s.slug}
              delay={i * 90}
              className="group flex flex-col"
            >
              <ServiceVisual kind={s.kind} />
              <p className="mt-7 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-electric-600">
                Division 0{i + 1}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.015em] text-navy-900">
                {s.title}
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink-500">
                {s.short}
              </p>
              <ul className="mt-5 space-y-2.5">
                {s.highlights.slice(0, 3).map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2.5 text-[14.5px] font-medium text-ink-700"
                  >
                    <Check
                      aria-hidden
                      className="size-4 text-electric-600"
                      strokeWidth={3}
                    />
                    {h}
                  </li>
                ))}
              </ul>
              <Link
                href={s.href}
                className="group/link mt-7 inline-flex w-fit items-center gap-2 font-semibold text-navy-900"
              >
                Explore {s.title}
                <ArrowRight
                  aria-hidden
                  className="size-4 text-electric-600 transition-transform group-hover/link:translate-x-1"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
