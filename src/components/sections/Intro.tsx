import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { links } from "@/content/site";

export function Intro() {
  return (
    <section
      aria-labelledby="intro-title"
      className="bg-mist-50 py-24 lg:py-32"
    >
      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <Eyebrow>Who we are</Eyebrow>
          <h2
            id="intro-title"
            className="text-statement mt-6 font-display font-medium text-navy-900"
          >
            A business solutions partner bringing together{" "}
            <span className="text-electric-600">people</span>,{" "}
            <span className="text-electric-600">technology</span> and{" "}
            <span className="text-electric-600">digital innovation</span>, so
            you can grow with one trusted team.
          </h2>
          <div className="mt-8 grid gap-6 text-[16.5px] leading-relaxed text-ink-500 sm:grid-cols-2">
            <p>
              Headquartered in Dubai, AXLGROW Technologies brings staff
              management, digital marketing and IT services under one roof. One
              partner, one conversation, one shared goal: your growth.
            </p>
            <p>
              Whether you&apos;re a startup building your first team, an SME
              growing its online presence or an established organisation
              modernising its operations, we shape practical solutions around
              your goals.
            </p>
          </div>
          <Link
            href={links.about}
            className="group mt-10 inline-flex items-center gap-2 font-semibold text-navy-900"
          >
            <span className="border-b border-navy-900/20 pb-0.5 transition-colors group-hover:border-electric-600">
              More about AXLGROW
            </span>
            <ArrowRight
              aria-hidden
              className="size-4 text-electric-600 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={120}>
          <Convergence />
        </Reveal>
      </Container>
    </section>
  );
}

/** Three overlapping disciplines converging on growth. */
function Convergence() {
  return (
    <figure className="mx-auto w-full max-w-[460px]">
      <svg
        viewBox="0 0 420 400"
        className="w-full"
        role="img"
        aria-labelledby="conv-title"
      >
        <title id="conv-title">
          People, digital and technology overlapping, with growth at the centre
        </title>
        <defs>
          <linearGradient id="cv-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#22C7F5" />
            <stop offset="1" stopColor="#1F5BFF" />
          </linearGradient>
          <linearGradient id="cv-b" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7C4DFF" />
            <stop offset="1" stopColor="#1F5BFF" />
          </linearGradient>
          <linearGradient id="cv-c" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#1F5BFF" />
            <stop offset="1" stopColor="#22C7F5" />
          </linearGradient>
        </defs>
        <g style={{ mixBlendMode: "multiply" }}>
          <circle
            cx="210"
            cy="140"
            r="112"
            fill="#22C7F5"
            fillOpacity="0.1"
            stroke="url(#cv-a)"
            strokeWidth="1.5"
          />
          <circle
            cx="150"
            cy="245"
            r="112"
            fill="#7C4DFF"
            fillOpacity="0.08"
            stroke="url(#cv-b)"
            strokeWidth="1.5"
          />
          <circle
            cx="270"
            cy="245"
            r="112"
            fill="#1F5BFF"
            fillOpacity="0.08"
            stroke="url(#cv-c)"
            strokeWidth="1.5"
          />
        </g>
        {/* Centre */}
        <circle cx="210" cy="212" r="38" fill="#0B1A3A" />
        <circle
          cx="210"
          cy="212"
          r="46"
          fill="none"
          stroke="#0B1A3A"
          strokeOpacity="0.12"
        />
        <text
          x="210"
          y="217"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontSize="14"
          fontWeight="600"
          fill="#fff"
        >
          Growth
        </text>
        {/* Labels */}
        <Label x={210} y={88} text="People" />
        <Label x={108} y={290} text="Digital" />
        <Label x={312} y={290} text="Technology" />
      </svg>
      <figcaption className="mt-4 text-center text-sm text-ink-500">
        Three disciplines, working as one
      </figcaption>
    </figure>
  );
}

function Label({ x, y, text }: { x: number; y: number; text: string }) {
  const w = text.length * 8.6 + 28;
  return (
    <g>
      <rect
        x={x - w / 2}
        y={y - 15}
        width={w}
        height="30"
        rx="15"
        fill="#fff"
        stroke="#E2E7EF"
      />
      <text
        x={x}
        y={y + 5}
        textAnchor="middle"
        fontFamily="var(--font-sans)"
        fontSize="13.5"
        fontWeight="600"
        fill="#0B1A3A"
      >
        {text}
      </text>
    </g>
  );
}
