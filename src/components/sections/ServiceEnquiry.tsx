import { Check, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { ContactForm } from "@/components/forms/ContactForm";
import type { ServiceValue } from "@/lib/contact";
import { links, site } from "@/content/site";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow?: string;
  title: string;
  text: string;
  points: string[];
  /** Service preselected in the enquiry form. */
  service: ServiceValue;
  defaultSubject?: string;
  messagePlaceholder: string;
  /** Visual treatment, so each service page closes differently. */
  tone?: "mist" | "navy" | "gradient";
  /** Unique per page; hero CTAs link to #id. */
  id?: string;
};

export function ServiceEnquiry({
  eyebrow = "Start the conversation",
  title,
  text,
  points,
  service,
  defaultSubject,
  messagePlaceholder,
  tone = "mist",
  id = "enquiry",
}: Props) {
  const dark = tone === "navy";

  const intro = (
    <div>
      <Eyebrow tone={dark ? "dark" : "light"}>{eyebrow}</Eyebrow>
      <h2
        id={`${id}-title`}
        className={cn(
          "text-h2 mt-6 font-display font-semibold",
          dark ? "text-white" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          "mt-6 max-w-md text-[16.5px] leading-relaxed",
          dark ? "text-white/65" : "text-ink-500",
        )}
      >
        {text}
      </p>
      <ul className="mt-8 space-y-3">
        {points.map((p) => (
          <li
            key={p}
            className={cn(
              "flex items-center gap-3 text-[15px] font-medium",
              dark ? "text-white/85" : "text-ink-700",
            )}
          >
            <span className="bg-brand-gradient flex size-5 shrink-0 items-center justify-center rounded-full text-white">
              <Check aria-hidden className="size-3" strokeWidth={3} />
            </span>
            {p}
          </li>
        ))}
      </ul>
      <div
        className={cn(
          "mt-10 space-y-3 border-t pt-8 text-[15px]",
          dark ? "border-white/10 text-white/70" : "border-line text-ink-500",
        )}
      >
        <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em]">
          Or reach us directly
        </p>
        <a
          href={links.email}
          className={cn(
            "flex items-center gap-3",
            dark ? "hover:text-white" : "hover:text-navy-900",
          )}
        >
          <Mail
            aria-hidden
            className={cn(
              "size-[18px]",
              dark ? "text-electric-400" : "text-electric-600",
            )}
          />
          {site.email}
        </a>
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "flex items-center gap-3",
            dark ? "hover:text-white" : "hover:text-navy-900",
          )}
        >
          <WhatsAppIcon
            className={cn(
              "size-[18px]",
              dark ? "text-electric-400" : "text-electric-600",
            )}
          />
          {site.phoneDisplay}
        </a>
      </div>
    </div>
  );

  const card = (
    <ContactForm
      defaultService={service}
      defaultSubject={defaultSubject}
      messagePlaceholder={messagePlaceholder}
      tone={dark ? "dark" : "light"}
    />
  );

  if (tone === "navy") {
    return (
      <section
        id={id}
        aria-labelledby={`${id}-title`}
        className="py-20 lg:py-28"
      >
        <Container>
          <Reveal className="relative isolate overflow-hidden rounded-3xl bg-navy-900 px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
            <div aria-hidden className="absolute inset-0 -z-10">
              <div className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
              <div className="absolute -left-24 -top-24 size-96 rounded-full bg-electric-600/30 blur-[110px]" />
              <div className="absolute -bottom-32 right-0 size-96 rounded-full bg-violet-500/20 blur-[110px]" />
            </div>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">{intro}</div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:p-8 lg:col-span-7">
                {card}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    );
  }

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "py-24 lg:py-32",
        tone === "mist" ? "bg-mist-50" : "bg-white",
      )}
    >
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">{intro}</Reveal>
        <Reveal className="lg:col-span-7" delay={100}>
          {tone === "gradient" ? (
            <div className="bg-brand-gradient rounded-2xl p-px shadow-[0_40px_80px_-40px_rgb(124_77_255/0.45)]">
              <div className="rounded-[15px] bg-white p-6 sm:p-10">{card}</div>
            </div>
          ) : (
            <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_30px_70px_-40px_rgb(11_26_58/0.3)] sm:p-10">
              {card}
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
