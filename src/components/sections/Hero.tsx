import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/components/illustrations/HeroVisual";
import { links, services } from "@/content/site";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44"
    >
      {/* Background: faint grid + slow-moving gradient light */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_65%_35%,black,transparent_75%)]" />
        <div className="animate-drift absolute -right-[10%] -top-[20%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgb(124_77_255/0.16),transparent_65%)]" />
        <div
          className="animate-drift absolute -left-[15%] top-[30%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgb(34_199_245/0.14),transparent_65%)]"
          style={{ animationDelay: "-9s" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-white" />
      </div>

      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-line bg-white/80 py-1.5 pl-1.5 pr-4 text-[13px] font-medium text-ink-700 shadow-sm backdrop-blur">
            <span className="rounded-full bg-navy-900 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
              Dubai
            </span>
            Business solutions partner
          </p>

          <h1
            id="hero-title"
            className="animate-rise text-display mt-7 font-display font-semibold text-navy-900 [animation-delay:80ms]"
          >
            Empowering Businesses.
            <span className="text-gradient block pb-1">
              Accelerating Growth.
            </span>
          </h1>

          <p className="animate-rise mt-7 max-w-[34rem] text-lg leading-relaxed text-ink-500 [animation-delay:160ms] sm:text-[19px]">
            From building skilled teams to strengthening your digital presence
            and transforming business operations, AXLGROW Technologies delivers
            solutions that help businesses move forward.
          </p>

          <div className="animate-rise mt-10 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
            <Button href="#services" size="lg">
              Explore Our Services
            </Button>
            <Button
              href={links.contact}
              size="lg"
              variant="secondary"
              arrow={false}
            >
              Let&apos;s Talk
            </Button>
          </div>

          <ul
            aria-label="Our disciplines"
            className="animate-rise mt-14 grid max-w-lg grid-cols-3 border-t border-line pt-6 [animation-delay:320ms]"
          >
            {services.map((s, i) => (
              <li
                key={s.slug}
                className={i > 0 ? "border-l border-line pl-4 sm:pl-6" : "pr-4"}
              >
                <s.icon aria-hidden className="size-5 text-electric-600" />
                <p className="mt-2.5 text-[13.5px] font-semibold leading-snug text-navy-900 sm:text-sm">
                  {s.title}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-rise [animation-delay:200ms] lg:col-span-6">
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
