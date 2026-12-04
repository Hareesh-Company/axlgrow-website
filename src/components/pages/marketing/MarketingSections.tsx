import {
  Heart,
  MessageCircle,
  MousePointer2,
  Play,
  Search,
  Share2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { DigitalCollage } from "@/components/illustrations/DigitalCollage";
import {
  marketingPage,
  type MarketingServiceKind,
} from "@/content/pages/digital-marketing";
import { cn } from "@/lib/cn";

export function MarketingHero({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <section
      aria-labelledby="marketing-page-title"
      className="relative isolate overflow-hidden pb-24 pt-32 lg:pb-32 lg:pt-40"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent_75%)]" />
        <div className="animate-drift absolute left-1/2 top-[-20%] size-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(124_77_255/0.14),transparent_65%)]" />
      </div>

      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Breadcrumbs
            items={crumbs}
            className="animate-rise flex justify-center"
          />
          <p className="animate-rise mt-8 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-violet-500 [animation-delay:60ms]">
            Digital Marketing
          </p>
          <h1
            id="marketing-page-title"
            className="animate-rise text-display mt-4 font-display font-semibold text-navy-900 [animation-delay:100ms]"
          >
            Turn visibility into{" "}
            <span className="text-gradient">business growth.</span>
          </h1>
          <p className="animate-rise mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink-500 [animation-delay:160ms]">
            AXLGROW is your digital growth partner. We build the brand, website,
            content and campaigns that put your business in front of the right
            audience and turn their attention into enquiries.
          </p>
          <div className="animate-rise mt-10 flex flex-col justify-center gap-3 [animation-delay:220ms] sm:flex-row">
            <Button href="#marketing-enquiry" size="lg">
              Grow my presence
            </Button>
            <Button
              href="#marketing-services"
              size="lg"
              variant="secondary"
              arrow={false}
            >
              See what we do
            </Button>
          </div>
        </div>

        <div className="animate-rise mt-20 [animation-delay:260ms] lg:mt-24">
          <DigitalCollage />
        </div>
      </Container>
    </section>
  );
}

/** Four outcomes arranged around a loop, each mapped to the services that drive it. */
export function GrowthLoop() {
  const { outcomes } = marketingPage;
  return (
    <section aria-labelledby="loop-title" className="bg-mist-50 py-24 lg:py-32">
      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            id="loop-title"
            eyebrow="How digital growth works"
            title="Every channel working towards one goal"
            text="Visibility brings people in, a strong presence earns their trust, engagement keeps them close and growth follows. We connect every service to that cycle."
          />
          <LoopDiagram />
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {outcomes.map((o, i) => (
            <Reveal
              key={o.title}
              delay={i * 80}
              className={cn(
                "rounded-2xl bg-white p-7 ring-1 ring-inset ring-line",
                i % 2 === 1 && "sm:translate-y-10",
              )}
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
                  <o.icon aria-hidden className="size-5" />
                </span>
                <span
                  aria-hidden
                  className="font-display text-sm font-semibold text-ink-500"
                >
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-navy-900">
                {o.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-500">
                {o.text}
              </p>
              <p className="mt-5 flex flex-wrap gap-1.5">
                {o.drivers.map((d) => (
                  <span
                    key={d}
                    className="rounded-full bg-mist-100 px-2.5 py-1 text-[12px] font-medium text-ink-700"
                  >
                    {d}
                  </span>
                ))}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function LoopDiagram() {
  const labels = ["Visibility", "Presence", "Engagement", "Growth"];
  const labelPos: [number, number, "start" | "middle" | "end"][] = [
    [130, 4, "middle"],
    [252, 134, "start"],
    [130, 266, "middle"],
    [8, 134, "end"],
  ];
  const pos = [
    [130, 22],
    [238, 130],
    [130, 238],
    [22, 130],
  ];
  return (
    <svg
      viewBox="-80 -14 420 296"
      className="mt-12 hidden w-[22rem] overflow-visible lg:block"
      aria-hidden
      fill="none"
    >
      <defs>
        <linearGradient id="loop-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22C7F5" />
          <stop offset="0.5" stopColor="#1F5BFF" />
          <stop offset="1" stopColor="#7C4DFF" />
        </linearGradient>
        <marker
          id="loop-arrow"
          viewBox="0 0 10 10"
          refX="5"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M0 0 L10 5 L0 10 z" fill="#7C4DFF" />
        </marker>
      </defs>
      <circle cx="130" cy="130" r="108" stroke="#E2E7EF" strokeWidth="1.5" />
      <path
        d="M130 22 A108 108 0 1 1 22 130"
        stroke="url(#loop-g)"
        strokeWidth="2.5"
        strokeLinecap="round"
        markerEnd="url(#loop-arrow)"
      />
      {pos.map(([x, y], i) => (
        <g key={labels[i]}>
          <circle
            cx={x}
            cy={y}
            r="6"
            fill="#fff"
            stroke="#1F5BFF"
            strokeWidth="2"
          />
          <text
            x={labelPos[i][0]}
            y={labelPos[i][1]}
            textAnchor={labelPos[i][2]}
            fontFamily="var(--font-sans)"
            fontSize="12.5"
            fontWeight="600"
            fill="#5B6478"
          >
            {labels[i]}
          </text>
        </g>
      ))}
      <text
        x="130"
        y="126"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="15"
        fontWeight="600"
        fill="#0B1A3A"
      >
        Digital
      </text>
      <text
        x="130"
        y="146"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="15"
        fontWeight="600"
        fill="#0B1A3A"
      >
        growth
      </text>
    </svg>
  );
}

const bentoLayout: Record<MarketingServiceKind, string> = {
  social: "lg:col-span-2",
  web: "lg:row-span-2",
  seo: "",
  ads: "",
  brand: "",
  content: "lg:col-span-2",
};

export function MarketingServices() {
  return (
    <section
      id="marketing-services"
      aria-labelledby="mkt-services-title"
      className="py-24 lg:py-32"
    >
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="mkt-services-title"
            eyebrow="Our services"
            title="Everything your brand needs to grow online"
            className="lg:col-span-7"
          />
          <p className="max-w-md text-[16.5px] leading-relaxed text-ink-500 lg:col-span-5 lg:justify-self-end">
            Six complementary services, planned together, so your brand looks
            and sounds the same everywhere it appears.
          </p>
        </Reveal>

        <div className="mt-16 grid auto-rows-auto gap-5 md:grid-cols-2 lg:grid-cols-3">
          {marketingPage.services.map((s, i) => {
            const dark = s.kind === "web";
            return (
              <Reveal
                as="article"
                key={s.id}
                delay={(i % 3) * 80}
                className={cn(
                  "group relative flex scroll-mt-28 flex-col overflow-hidden rounded-2xl p-7 transition-shadow duration-300 sm:p-8",
                  dark
                    ? "bg-navy-900 text-white"
                    : "bg-white ring-1 ring-inset ring-line hover:shadow-[0_30px_60px_-36px_rgb(11_26_58/0.35)]",
                  bentoLayout[s.kind],
                )}
              >
                <span id={s.id} className="absolute -top-28" aria-hidden />
                <div
                  className={cn(
                    "relative mb-8 overflow-hidden rounded-xl",
                    dark ? "flex-1" : "",
                  )}
                >
                  <BentoArt kind={s.kind} />
                </div>
                <div className="flex items-center gap-3">
                  <s.icon
                    aria-hidden
                    className={cn(
                      "size-5",
                      dark ? "text-cyan-400" : "text-violet-500",
                    )}
                  />
                  <h3
                    className={cn(
                      "font-display text-xl font-semibold",
                      dark ? "text-white" : "text-navy-900",
                    )}
                  >
                    {s.title}
                  </h3>
                </div>
                <p
                  className={cn(
                    "mt-3 text-[15px] leading-relaxed",
                    dark ? "text-white/65" : "text-ink-500",
                  )}
                >
                  {s.text}
                </p>
                <p className="mt-5 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[12px] font-medium",
                        dark
                          ? "bg-white/10 text-white/80"
                          : "bg-mist-100 text-ink-700",
                      )}
                    >
                      {t}
                    </span>
                  ))}
                </p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/** Small illustrative vignette for each marketing service. */
function BentoArt({ kind }: { kind: MarketingServiceKind }) {
  switch (kind) {
    case "social":
      return (
        <div className="flex items-end gap-3 bg-mist-50 p-4">
          {[
            "from-cyan-400 to-electric-600",
            "from-electric-500 to-violet-500",
            "from-violet-500 to-[#ff6fb5]",
            "from-electric-600 to-cyan-300",
          ].map((g, i) => (
            <div
              key={g}
              className={cn(
                "flex-1 rounded-lg bg-white p-2 shadow-sm ring-1 ring-line transition-transform duration-500 group-hover:-translate-y-1",
                i === 3 && "hidden sm:block",
              )}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div
                className={`aspect-square rounded-md bg-gradient-to-br ${g}`}
              />
              <div className="mt-2 flex items-center gap-1.5 text-ink-500">
                <Heart aria-hidden className="size-3" />
                <MessageCircle aria-hidden className="size-3" />
                <Share2 aria-hidden className="ml-auto size-3" />
              </div>
            </div>
          ))}
        </div>
      );
    case "web":
      return (
        <div className="relative flex h-full min-h-56 items-center justify-center bg-[radial-gradient(circle_at_50%_0%,rgb(31_91_255/0.35),transparent_65%)] p-6">
          <div className="bg-grid-light absolute inset-0" />
          <div className="relative w-[78%] rounded-lg border border-white/15 bg-navy-800/80 p-3 backdrop-blur">
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-1.5 rounded-full bg-white/30" />
              ))}
            </div>
            <span className="mt-3 block h-2.5 w-[70%] rounded bg-white/80" />
            <span className="bg-brand-gradient mt-1.5 block h-2.5 w-[45%] rounded" />
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-8 rounded bg-white/10" />
              ))}
            </div>
          </div>
          <div className="absolute bottom-5 right-[8%] w-[26%] rounded-xl border-[3px] border-white/70 bg-navy-800 p-1.5 transition-transform duration-500 group-hover:-translate-y-1.5">
            <span className="block h-1.5 w-[70%] rounded bg-white/70" />
            <span className="mt-1 block h-1.5 w-[50%] rounded bg-cyan-400" />
            <span className="mt-2 block h-8 rounded bg-white/10" />
          </div>
        </div>
      );
    case "seo":
      return (
        <div className="h-36 space-y-2 bg-mist-50 p-4">
          <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 ring-1 ring-line">
            <Search aria-hidden className="size-3 text-ink-500" />
            <span className="h-1.5 w-20 rounded bg-ink-500/25" />
          </div>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={cn(
                "rounded-md px-3 py-1.5 transition-all duration-500",
                i === 0
                  ? "bg-white ring-1 ring-electric-100 group-hover:ring-electric-600/40"
                  : "opacity-50",
              )}
            >
              <span
                className={cn(
                  "block h-1.5 rounded",
                  i === 0 ? "w-[60%] bg-electric-600" : "w-[50%] bg-ink-500/40",
                )}
              />
              <span className="mt-1 block h-1 w-[85%] rounded bg-ink-500/20" />
            </div>
          ))}
        </div>
      );
    case "ads":
      return (
        <div className="relative flex h-36 items-center justify-center bg-mist-50">
          {[96, 68, 40].map((d, i) => (
            <span
              key={d}
              className={cn(
                "absolute rounded-full border-2",
                i === 0
                  ? "border-violet-500/20"
                  : i === 1
                    ? "border-violet-500/40"
                    : "border-violet-500 bg-violet-500/10",
              )}
              style={{ width: d, height: d }}
            />
          ))}
          <span className="absolute size-3 rounded-full bg-violet-500" />
          <MousePointer2
            aria-hidden
            className="absolute left-[56%] top-[54%] size-6 fill-navy-900 text-white transition-transform duration-500 group-hover:-translate-x-1.5 group-hover:-translate-y-1.5"
          />
        </div>
      );
    case "brand":
      return (
        <div className="flex h-36 items-center gap-5 bg-mist-50 p-5">
          <span className="font-display text-5xl font-semibold tracking-tight text-navy-900">
            Aa
          </span>
          <div className="grid flex-1 grid-cols-2 gap-1.5">
            {[
              "bg-navy-900",
              "bg-electric-600",
              "bg-violet-500",
              "bg-cyan-400",
            ].map((c, i) => (
              <span
                key={c}
                className={`h-9 rounded-md ${c} transition-transform duration-500 group-hover:scale-[1.04]`}
                style={{ transitionDelay: `${i * 50}ms` }}
              />
            ))}
          </div>
        </div>
      );
    case "content":
      return (
        <div className="grid h-36 grid-cols-5 gap-3 bg-mist-50 p-4">
          <div className="relative col-span-2 flex items-center justify-center overflow-hidden rounded-lg bg-navy-900">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgb(124_77_255/0.6),transparent_60%)]" />
            <span className="relative flex size-10 items-center justify-center rounded-full bg-white/90 transition-transform duration-500 group-hover:scale-110">
              <Play
                aria-hidden
                className="ml-0.5 size-4 fill-navy-900 text-navy-900"
              />
            </span>
          </div>
          <div className="col-span-3 space-y-2 rounded-lg bg-white p-3 ring-1 ring-line">
            <span className="block h-2 w-[60%] rounded bg-navy-900/80" />
            <span className="block h-1.5 w-full rounded bg-mist-100" />
            <span className="block h-1.5 w-[92%] rounded bg-mist-100" />
            <span className="block h-1.5 w-[80%] rounded bg-mist-100" />
            <span className="bg-brand-gradient block h-1.5 w-[40%] rounded" />
          </div>
        </div>
      );
  }
}

export function MarketingProcess() {
  return (
    <section
      aria-labelledby="mkt-process-title"
      className="relative isolate overflow-hidden bg-navy-900 py-24 text-white lg:py-32"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -right-32 top-0 size-[36rem] rounded-full bg-violet-500/25 blur-[130px]" />
        <div className="absolute -left-40 bottom-0 size-[30rem] rounded-full bg-electric-600/20 blur-[120px]" />
      </div>
      <Container>
        <Reveal>
          <SectionHeading
            id="mkt-process-title"
            tone="dark"
            eyebrow="Our process"
            title="Strategy first. Then create, launch and keep improving."
            align="center"
          />
        </Reveal>
        <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {marketingPage.process.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 80}
              className="relative bg-navy-900 p-8 lg:p-10"
            >
              <span className="text-gradient font-display text-6xl font-semibold leading-none">
                0{i + 1}
              </span>
              <div className="mt-10 flex items-center gap-3">
                <s.icon aria-hidden className="size-5 text-cyan-400" />
                <h3 className="font-display text-xl font-semibold">
                  {s.title}
                </h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-white/60">
                {s.text}
              </p>
            </Reveal>
          ))}
        </ol>
        <p className="mt-8 text-center text-[15px] text-white/55">
          Step four feeds back into step one: every report shapes the next round
          of strategy.
        </p>
      </Container>
    </section>
  );
}
