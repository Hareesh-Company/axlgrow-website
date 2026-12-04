import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { links, site } from "@/content/site";
import { cn } from "@/lib/cn";

export type FaqItem = { q: string; a: string };

type Props = {
  items: FaqItem[];
  title?: string;
  intro?: string;
  /** "split": heading left, questions right. "centered": stacked, narrow column. */
  layout?: "split" | "centered";
  /** Unique per page (pages stay mounted while hidden, so ids must not repeat). */
  id?: string;
  className?: string;
};

/** Accessible FAQ built on native <details>, so it works without JavaScript. */
export function FAQ({
  items,
  title = "Frequently asked questions",
  intro,
  layout = "split",
  className,
  id = "faq",
}: Props) {
  const list = (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left font-display text-[17px] font-semibold leading-snug text-navy-900 transition-colors hover:text-electric-600 sm:text-lg [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-line text-navy-900 transition-all duration-300 group-open:rotate-45 group-open:border-electric-600 group-open:bg-electric-600 group-open:text-white">
              <Plus aria-hidden className="size-4" />
            </span>
          </summary>
          <p className="-mt-1 max-w-2xl pb-7 pr-12 text-[15.5px] leading-relaxed text-ink-500">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );

  const help = (
    <p className="mt-6 text-[15px] text-ink-500">
      Still have a question?{" "}
      <a
        href={links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-electric-600 underline-offset-4 hover:underline"
      >
        Message us on WhatsApp
      </a>{" "}
      or email{" "}
      <a
        href={links.email}
        className="font-semibold text-electric-600 underline-offset-4 hover:underline"
      >
        {site.email}
      </a>
      .
    </p>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("py-24 lg:py-32", className)}
    >
      <Container>
        {layout === "split" ? (
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
              <SectionHeading
                id={`${id}-title`}
                eyebrow="FAQs"
                title={title}
                text={intro}
              />
              {help}
            </Reveal>
            <Reveal className="lg:col-span-8" delay={100}>
              {list}
            </Reveal>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <SectionHeading
                id={`${id}-title`}
                eyebrow="FAQs"
                title={title}
                text={intro}
                align="center"
              />
            </Reveal>
            <Reveal className="mt-14" delay={100}>
              {list}
              <div className="text-center">{help}</div>
            </Reveal>
          </div>
        )}
      </Container>
    </section>
  );
}
