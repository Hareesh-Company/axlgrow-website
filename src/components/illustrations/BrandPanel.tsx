import Image from "next/image";
import { MapPin } from "lucide-react";
import mark from "../../../public/brand/mark-on-dark.png";

/** About page visual: the AXLGROW mark in orbit above a stylised city skyline. */
export function BrandPanel() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="relative isolate aspect-[5/6] overflow-hidden rounded-3xl bg-navy-900 shadow-[0_50px_100px_-50px_rgb(11_26_58/0.7)]">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_35%,black,transparent_75%)]" />
          <div className="absolute left-1/2 top-[30%] size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-600/30 blur-[90px]" />
          <div className="absolute -bottom-20 right-0 size-72 rounded-full bg-violet-500/25 blur-[90px]" />
        </div>

        {/* Orbit + mark */}
        <svg
          viewBox="0 0 400 480"
          aria-hidden
          className="absolute inset-0 size-full"
          fill="none"
        >
          <defs>
            <linearGradient id="bp-orbit" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#22C7F5" />
              <stop offset="0.5" stopColor="#1F5BFF" />
              <stop offset="1" stopColor="#7C4DFF" />
            </linearGradient>
            <linearGradient id="bp-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6A95FF" stopOpacity="0.9" />
              <stop offset="1" stopColor="#6A95FF" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <circle
            cx="200"
            cy="170"
            r="128"
            stroke="#fff"
            strokeOpacity="0.08"
          />
          <circle
            cx="200"
            cy="170"
            r="92"
            stroke="#fff"
            strokeOpacity="0.12"
            strokeDasharray="3 6"
          />
          <g transform="rotate(-20 200 170)">
            <ellipse
              cx="200"
              cy="170"
              rx="170"
              ry="56"
              stroke="url(#bp-orbit)"
              strokeOpacity="0.25"
            />
            <ellipse
              cx="200"
              cy="170"
              rx="170"
              ry="56"
              stroke="url(#bp-orbit)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="300 500"
              className="animate-glide"
            />
          </g>

          {/* Stylised skyline */}
          <g stroke="url(#bp-sky)" strokeWidth="1.4" strokeLinejoin="round">
            <path d="M0 470 V430 H22 V412 H40 V430 H52 V398 H70 V470" />
            <path d="M70 470 V380 L82 370 L94 380 V470" />
            <path d="M100 470 V404 H126 V470" />
            <path d="M132 470 V360 Q145 340 158 360 V470" />
            <path d="M164 470 V392 H180 V470" />
            {/* tallest spire */}
            <path d="M188 470 V392 L194 384 V352 L198 338 V314 L200 296 L202 314 V338 L206 352 V384 L212 392 V470" />
            <path d="M218 470 V378 H238 V470" />
            <path d="M244 470 V340 Q262 326 280 340 V470" />
            <path d="M286 470 V396 H304 V470" />
            <path d="M310 470 V366 L330 352 V470" />
            <path d="M336 470 V410 H356 V388 H370 V470" />
            <path d="M376 470 V420 H400" />
          </g>
          <line
            x1="0"
            y1="470.5"
            x2="400"
            y2="470.5"
            stroke="#fff"
            strokeOpacity="0.2"
          />
        </svg>

        <div className="absolute left-1/2 top-[35.5%] flex aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/70 ring-1 ring-white/10 backdrop-blur">
          <Image src={mark} alt="" sizes="180px" className="w-[70%]" priority />
        </div>

        <p className="absolute inset-x-0 top-[55%] text-center text-[13px] font-semibold tracking-[0.22em] text-white/80">
          INNOVATE <span className="text-cyan-400">•</span> ELEVATE{" "}
          <span className="text-violet-400">•</span> GROW
        </p>
      </div>

      <div className="animate-float absolute -bottom-5 left-6 flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 shadow-[0_24px_50px_-24px_rgb(11_26_58/0.45)] sm:-left-6">
        <span className="flex size-9 items-center justify-center rounded-lg bg-electric-50 text-electric-600">
          <MapPin aria-hidden className="size-[18px]" />
        </span>
        <span>
          <span className="block text-[12px] font-medium text-ink-500">
            Headquartered in
          </span>
          <span className="block text-[14px] font-semibold text-navy-900">
            Dubai, UAE
          </span>
        </span>
      </div>
    </div>
  );
}
