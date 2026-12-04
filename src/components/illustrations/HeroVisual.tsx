import Image from "next/image";
import { Check, Cpu, Megaphone, TrendingUp, Users } from "lucide-react";
import mark from "../../../public/brand/mark-on-dark.png";

/**
 * Hero composition: an orbital "growth engine" echoing the logo's orbit,
 * with the three disciplines as connected nodes around the AXLGROW core.
 * Purely illustrative — no figures or claims.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px] sm:max-w-[560px]">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgb(31_91_255/0.22),transparent_65%)] blur-2xl"
      />

      <svg
        viewBox="0 0 560 560"
        aria-hidden
        className="absolute inset-0 size-full overflow-visible"
        fill="none"
      >
        <defs>
          <linearGradient id="hv-brand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#22C7F5" />
            <stop offset="0.5" stopColor="#1F5BFF" />
            <stop offset="1" stopColor="#7C4DFF" />
          </linearGradient>
          <linearGradient id="hv-link" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#1F5BFF" stopOpacity="0.15" />
            <stop offset="1" stopColor="#1F5BFF" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Rings */}
        <circle
          cx="280"
          cy="280"
          r="258"
          stroke="#E2E7EF"
          strokeDasharray="2 7"
        />
        <circle cx="280" cy="280" r="190" stroke="#E2E7EF" />
        <circle
          cx="280"
          cy="280"
          r="122"
          stroke="#E2E7EF"
          strokeDasharray="4 6"
        />

        {/* Connection lines core → nodes, with flowing dashes */}
        {[
          [280, 90],
          [444.5, 375],
          [115.5, 375],
        ].map(([x, y]) => (
          <line
            key={`${x}-${y}`}
            x1="280"
            y1="280"
            x2={x}
            y2={y}
            stroke="#1F5BFF"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            className="animate-dash"
          />
        ))}

        {/* Orbit swoosh, inspired by the logo */}
        <g transform="rotate(-22 280 280)">
          <ellipse
            cx="280"
            cy="280"
            rx="262"
            ry="88"
            stroke="url(#hv-brand)"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          <ellipse
            cx="280"
            cy="280"
            rx="262"
            ry="88"
            stroke="url(#hv-brand)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="420 700"
            className="animate-glide"
          />
        </g>

        {/* Small satellites on the outer ring */}
        <circle cx="38" cy="250" r="4" fill="#7C4DFF" />
        <circle cx="520" cy="200" r="3" fill="#22C7F5" />
        <circle cx="370" cy="530" r="3.5" fill="#1F5BFF" />
      </svg>

      {/* Core */}
      <div className="absolute left-1/2 top-1/2 flex aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-navy-900 shadow-[0_30px_60px_-20px_rgb(11_26_58/0.6),0_0_0_10px_rgb(255_255_255),0_0_0_11px_#E2E7EF]">
        <div
          aria-hidden
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgb(34_199_245/0.35),transparent_60%)]"
        />
        <Image
          src={mark}
          alt=""
          className="relative w-[64%]"
          priority
          sizes="120px"
        />
      </div>

      {/* Discipline nodes (positions match the SVG lines) */}
      <Node
        style={{ left: "50%", top: "16.07%" }}
        label="People"
        icon={<Users />}
      />
      <Node
        style={{ left: "79.38%", top: "66.96%" }}
        label="Technology"
        icon={<Cpu />}
      />
      <Node
        style={{ left: "20.63%", top: "66.96%" }}
        label="Digital"
        icon={<Megaphone />}
      />

      {/* Floating UI panels */}
      <div className="animate-float absolute right-[-3%] top-[3%] hidden w-[40%] max-w-[220px] rounded-xl border border-line bg-white/90 p-4 shadow-[0_24px_50px_-24px_rgb(11_26_58/0.35)] backdrop-blur sm:block">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-500">
            Digital growth
          </p>
          <span className="flex size-6 items-center justify-center rounded-md bg-electric-50 text-electric-600">
            <TrendingUp className="size-3.5" aria-hidden />
          </span>
        </div>
        <svg
          viewBox="0 0 200 64"
          className="mt-3 w-full"
          aria-hidden
          fill="none"
        >
          <defs>
            <linearGradient id="hv-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1F5BFF" stopOpacity="0.22" />
              <stop offset="1" stopColor="#1F5BFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 54 C 25 52, 35 44, 55 46 S 90 34, 110 32 S 150 18, 170 14 S 192 8, 200 4 L 200 64 L 0 64 Z"
            fill="url(#hv-area)"
          />
          <path
            d="M0 54 C 25 52, 35 44, 55 46 S 90 34, 110 32 S 150 18, 170 14 S 192 8, 200 4"
            stroke="url(#hv-brand)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="200" cy="4" r="3.5" fill="#7C4DFF" />
        </svg>
        <div className="mt-2 flex gap-1.5">
          {["SEO", "Social", "Ads"].map((t) => (
            <span
              key={t}
              className="rounded-full bg-mist-100 px-2 py-0.5 text-[11px] font-medium text-ink-700"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div
        className="animate-float absolute left-[-5%] top-[17%] hidden w-[40%] max-w-[210px] rounded-xl border border-line bg-white/90 p-4 shadow-[0_24px_50px_-24px_rgb(11_26_58/0.35)] backdrop-blur sm:block"
        style={{ animationDelay: "-3.5s" }}
      >
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-500">
          Talent pipeline
        </p>
        <div className="mt-3 flex -space-x-2">
          {[
            "from-cyan-400 to-electric-600",
            "from-electric-500 to-violet-500",
            "from-violet-400 to-electric-600",
          ].map((g) => (
            <span
              key={g}
              className={`flex size-8 items-center justify-center rounded-full bg-gradient-to-br ${g} ring-2 ring-white`}
            >
              <Users className="size-3.5 text-white" aria-hidden />
            </span>
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {[
            ["Sourcing", "w-[88%]"],
            ["Screening", "w-[66%]"],
            ["Placement", "w-[44%]"],
          ].map(([label, w]) => (
            <div key={label}>
              <p className="text-[11px] font-medium text-ink-500">{label}</p>
              <div className="mt-1 h-1.5 rounded-full bg-mist-100">
                <div className={`bg-brand-gradient h-full rounded-full ${w}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="animate-float absolute bottom-[1%] left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-line bg-white/95 py-2 pl-2 pr-4 shadow-[0_18px_40px_-20px_rgb(11_26_58/0.35)] backdrop-blur md:flex"
        style={{ animationDelay: "-1.8s" }}
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-brand-gradient text-white">
          <Check className="size-3.5" aria-hidden />
        </span>
        <span className="text-[12.5px] font-semibold text-navy-900">
          Process automated
        </span>
      </div>
    </div>
  );
}

function Node({
  style,
  label,
  icon,
}: {
  style: React.CSSProperties;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="absolute -translate-x-1/2 -translate-y-1/2" style={style}>
      <span className="flex size-12 items-center justify-center rounded-full border border-line bg-white text-electric-600 shadow-[0_12px_30px_-12px_rgb(31_91_255/0.45)] sm:size-14 [&>svg]:size-5 sm:[&>svg]:size-6">
        {icon}
      </span>
      <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-navy-900 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white">
        {label}
      </span>
    </div>
  );
}
