import { Check, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { TalentBoard } from "@/components/illustrations/TalentBoard";
import { staffPage } from "@/content/pages/staff-management";
import { cn } from "@/lib/cn";

export function StaffHero({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <section
      aria-labelledby="staff-page-title"
      className="relative isolate overflow-hidden bg-gradient-to-b from-mist-50 to-white pb-16 pt-32 lg:pb-24 lg:pt-40"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_80%_30%,black,transparent_75%)]" />
        <div className="animate-drift absolute -right-40 top-0 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(34_199_245/0.18),transparent_65%)]" />
      </div>

      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Breadcrumbs items={crumbs} className="animate-rise" />
          <p className="animate-rise mt-8 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-electric-600 [animation-delay:60ms]">
            Staff Management
          </p>
          <h1
            id="staff-page-title"
            className="animate-rise text-display mt-4 font-display font-semibold text-navy-900 [animation-delay:100ms]"
          >
            The right people,{" "}
            <span className="text-gradient">ready when you are.</span>
          </h1>
          <p className="animate-rise mt-7 max-w-[34rem] text-lg leading-relaxed text-ink-500 [animation-delay:160ms]">
            AXLGROW is your workforce solutions partner. We recruit a single
            specialist, supply skilled teams or manage an entire outsourced
            workforce, on terms that fit your operations and your budget.
          </p>
          <div className="animate-rise mt-10 flex flex-col gap-3 [animation-delay:220ms] sm:flex-row">
            <Button href="#staff-enquiry" size="lg">
              Find Talent
            </Button>
            <Button
              href="#staff-services"
              size="lg"
              variant="secondary"
              arrow={false}
            >
              Explore staffing services
            </Button>
          </div>
        </div>
        <div className="animate-rise [animation-delay:200ms] lg:col-span-6">
          <TalentBoard />
        </div>
      </Container>
    </section>
  );
}

export function StaffServices() {
  const { services } = staffPage;
  return (
    <section
      id="staff-services"
      aria-labelledby="staff-services-title"
      className="py-24 lg:py-32"
    >
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <SectionHeading
            id="staff-services-title"
            eyebrow="What we offer"
            title="Workforce solutions for every stage of growth"
            text="Five ways we help you build, scale and manage your team."
          />
          <nav aria-label="Staffing services" className="mt-10 hidden lg:block">
            <ul className="border-l border-line">
              {services.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="group -ml-px flex items-center gap-3 border-l-2 border-transparent py-2.5 pl-5 text-[15px] font-medium text-ink-500 transition-colors hover:border-electric-600 hover:text-navy-900"
                  >
                    <span className="font-display text-xs text-electric-600">
                      0{i + 1}
                    </span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>

        <div className="lg:col-span-8">
          {services.map((s, i) => (
            <Reveal
              as="article"
              key={s.id}
              className="group scroll-mt-28 border-t border-line py-12 first:border-t-0 first:pt-0 lg:py-14"
            >
              <div id={s.id} className="flex items-center gap-5">
                <span className="flex size-14 items-center justify-center rounded-xl bg-electric-50 text-electric-600 transition-colors duration-300 group-hover:bg-electric-600 group-hover:text-white">
                  <s.icon aria-hidden className="size-6" />
                </span>
                <span className="font-display text-sm font-semibold text-ink-500">
                  0{i + 1} / 0{services.length}
                </span>
              </div>
              <h3 className="mt-6 font-display text-[clamp(1.5rem,1.25rem+1vw,2rem)] font-semibold leading-tight tracking-[-0.02em] text-navy-900">
                {s.title}
              </h3>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-500">
                {s.text}
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {s.includes.map((inc) => (
                  <li
                    key={inc}
                    className="flex items-start gap-3 text-[15px] font-medium text-ink-700"
                  >
                    <Check
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-electric-600"
                      strokeWidth={3}
                    />
                    {inc}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function EngagementModels() {
  return (
    <section
      aria-labelledby="models-title"
      className="bg-mist-50 py-24 lg:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="models-title"
            eyebrow="Engagement models"
            title="Choose how you engage"
            text="Every business needs people differently. Pick the model that fits, or combine them."
            align="center"
          />
        </Reveal>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {staffPage.models.map((m, i) => (
            <Reveal key={m.name} delay={i * 90} className="h-full">
              <div className="relative h-full overflow-hidden rounded-2xl border border-line bg-white p-8 transition-shadow duration-300 hover:shadow-[0_30px_60px_-36px_rgb(11_26_58/0.35)]">
                <span
                  aria-hidden
                  className="bg-brand-gradient absolute inset-x-0 top-0 h-1 opacity-80"
                />
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-navy-900 text-white">
                    <m.icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-navy-900">
                    {m.name}
                  </h3>
                </div>
                <dl className="mt-8 divide-y divide-line border-t border-line">
                  {m.rows.map(([k, v]) => (
                    <div key={k} className="py-4">
                      <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-500">
                        {k}
                      </dt>
                      <dd className="mt-1.5 text-[15.5px] font-medium text-navy-900">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink-500">
          Exact arrangements are agreed with you for each engagement.
        </p>
      </Container>
    </section>
  );
}

export function StaffPillars() {
  return (
    <section
      aria-labelledby="pillars-title"
      className="relative isolate overflow-hidden bg-navy-900 py-24 text-white lg:py-28"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute -top-40 left-1/3 size-[32rem] rounded-full bg-cyan-400/15 blur-[120px]" />
      </div>
      <Container>
        <Reveal className="max-w-2xl">
          <SectionHeading
            id="pillars-title"
            tone="dark"
            eyebrow="Our commitment"
            title="Affordable, flexible and built on understanding"
          />
        </Reveal>
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {staffPage.pillars.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 80}
              className="bg-navy-900 p-8 lg:p-10"
            >
              <p.icon
                aria-hidden
                className="size-8 text-cyan-400"
                strokeWidth={1.6}
              />
              <h3 className="mt-10 font-display text-2xl font-semibold">
                {p.title}
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-white/60">
                {p.text}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function RecruitmentProcess() {
  const steps = staffPage.process;
  return (
    <section aria-labelledby="process-title" className="py-24 lg:py-32">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="process-title"
            eyebrow="How we recruit"
            title="A structured process, from brief to first day"
            className="lg:col-span-7"
          />
          <p className="max-w-md text-[16.5px] leading-relaxed text-ink-500 lg:col-span-5 lg:justify-self-end">
            Every placement follows the same steps, so quality stays consistent
            whether you need one person or fifty.
          </p>
        </Reveal>

        <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className="relative">
              <div
                className={cn(
                  "h-full rounded-2xl border border-line bg-white p-6 lg:rounded-none lg:border-r-0",
                  i === 0 && "lg:rounded-l-2xl",
                  i === steps.length - 1 && "lg:rounded-r-2xl lg:border-r",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-full bg-electric-50 text-electric-600">
                    <s.icon aria-hidden className="size-5" />
                  </span>
                  <span
                    aria-hidden
                    data-num={`0${i + 1}`}
                    className="font-display text-3xl font-semibold text-mist-100 before:content-[attr(data-num)]"
                  />
                </div>
                <h3 className="mt-8 font-display text-lg font-semibold leading-snug text-navy-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-500">
                  {s.text}
                </p>
              </div>
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -right-3.5 top-1/2 z-10 hidden size-7 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-electric-600 lg:flex"
                >
                  <ChevronRight className="size-4" />
                </span>
              )}
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function Industries() {
  return (
    <section
      aria-labelledby="industries-title"
      className="bg-mist-50 py-24 lg:py-32"
    >
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <SectionHeading
            id="industries-title"
            eyebrow="Industries"
            title="Workforce solutions for different industries"
            text="We're open to supporting businesses in every sector. These are some of the areas where our workforce solutions fit naturally."
          />
          <a
            href="#staff-enquiry"
            className="group mt-8 inline-flex items-center gap-2 font-semibold text-navy-900"
          >
            Don&apos;t see your industry? Tell us about it
            <ChevronRight
              aria-hidden
              className="size-4 text-electric-600 transition-transform group-hover:translate-x-1"
            />
          </a>
        </Reveal>
        <Reveal className="lg:col-span-8" delay={100}>
          <ul className="grid grid-cols-2 border-l border-t border-line bg-white sm:grid-cols-3 lg:grid-cols-5">
            {staffPage.industries.map((ind) => (
              <li
                key={ind.name}
                className="group flex aspect-square flex-col justify-between border-b border-r border-line p-5 transition-colors duration-300 hover:bg-navy-900"
              >
                <ind.icon
                  aria-hidden
                  className="size-7 text-electric-600 transition-colors group-hover:text-cyan-400"
                  strokeWidth={1.6}
                />
                <span className="text-[14px] font-semibold leading-snug text-navy-900 transition-colors group-hover:text-white">
                  {ind.name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
