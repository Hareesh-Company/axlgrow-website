import type { ServiceKind } from "@/content/site";
import { cn } from "@/lib/cn";

const glows: Record<ServiceKind, string> = {
  staff:
    "bg-[radial-gradient(circle_at_30%_20%,rgb(34_199_245/0.35),transparent_55%),radial-gradient(circle_at_85%_90%,rgb(31_91_255/0.35),transparent_55%)]",
  marketing:
    "bg-[radial-gradient(circle_at_80%_15%,rgb(124_77_255/0.4),transparent_55%),radial-gradient(circle_at_15%_85%,rgb(31_91_255/0.3),transparent_55%)]",
  it: "bg-[radial-gradient(circle_at_50%_0%,rgb(31_91_255/0.4),transparent_60%),radial-gradient(circle_at_90%_90%,rgb(34_199_245/0.25),transparent_50%)]",
};

/** Dark illustrated tile for each service discipline. */
export function ServiceVisual({
  kind,
  className,
}: {
  kind: ServiceKind;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative isolate aspect-[4/3] overflow-hidden rounded-2xl bg-navy-900",
        className,
      )}
    >
      <div aria-hidden className={cn("absolute inset-0 -z-10", glows[kind])} />
      <div
        aria-hidden
        className="bg-grid-light absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />
      <div className="absolute inset-0 flex items-center justify-center p-6 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.035]">
        {kind === "staff" && <StaffArt />}
        {kind === "marketing" && <MarketingArt />}
        {kind === "it" && <ItArt />}
      </div>
    </div>
  );
}

function Person({
  x,
  y,
  s = 1,
  fill = "#fff",
}: {
  x: number;
  y: number;
  s?: number;
  fill?: string;
}) {
  return (
    <g fill={fill}>
      <circle cx={x} cy={y - 5 * s} r={5 * s} />
      <path
        d={`M${x - 9 * s} ${y + 10 * s} a ${9 * s} ${8 * s} 0 0 1 ${18 * s} 0 Z`}
      />
    </g>
  );
}

function StaffArt() {
  const r = 98;
  const sats = [0, 60, 120, 180, 240, 300].map((deg, i) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return {
      x: 200 + r * Math.cos(a),
      y: 150 + r * Math.sin(a) * 0.82,
      hi: i === 1 || i === 4,
    };
  });
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      aria-hidden
      fill="none"
    >
      <ellipse
        cx="200"
        cy="150"
        rx="140"
        ry="114"
        stroke="#fff"
        strokeOpacity="0.08"
      />
      <ellipse
        cx="200"
        cy="150"
        rx={r}
        ry={r * 0.82}
        stroke="#fff"
        strokeOpacity="0.16"
        strokeDasharray="3 6"
      />
      {sats.map((p, i) => (
        <line
          key={`l${i}`}
          x1="200"
          y1="150"
          x2={p.x}
          y2={p.y}
          stroke={p.hi ? "url(#sv-staff)" : "#fff"}
          strokeOpacity={p.hi ? 0.9 : 0.18}
          strokeWidth={p.hi ? 1.8 : 1}
          strokeDasharray={p.hi ? "4 5" : undefined}
          className={p.hi ? "animate-dash" : undefined}
        />
      ))}
      <circle cx="200" cy="150" r="54" fill="#22C7F5" fillOpacity="0.08" />
      <circle cx="200" cy="150" r="40" fill={"url(#sv-staff)"} />
      <Person x={200} y={150} s={1.5} />
      {sats.map((p, i) => (
        <g key={`s${i}`}>
          <circle
            cx={p.x}
            cy={p.y}
            r="17"
            fill="#142A5C"
            stroke={p.hi ? "#22C7F5" : "#fff"}
            strokeOpacity={p.hi ? 1 : 0.22}
            strokeWidth={p.hi ? 1.8 : 1}
          />
          <Person x={p.x} y={p.y} s={0.72} fill={p.hi ? "#fff" : "#9fb3dc"} />
          {p.hi && (
            <g>
              <circle cx={p.x + 13} cy={p.y - 13} r="7" fill="#22C7F5" />
              <path
                d={`M${p.x + 10} ${p.y - 13} l2 2 l4 -4`}
                stroke="#0B1A3A"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

function MarketingArt() {
  const bars = [38, 56, 50, 78, 96, 124];
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      aria-hidden
      fill="none"
    >
      {/* Browser frame */}
      <rect
        x="62"
        y="52"
        width="276"
        height="196"
        rx="12"
        fill="#fff"
        fillOpacity="0.04"
        stroke="#fff"
        strokeOpacity="0.16"
      />
      <line
        x1="62"
        y1="78"
        x2="338"
        y2="78"
        stroke="#fff"
        strokeOpacity="0.12"
      />
      {[80, 92, 104].map((cx) => (
        <circle
          key={cx}
          cx={cx}
          cy="65"
          r="3.5"
          fill="#fff"
          fillOpacity="0.25"
        />
      ))}
      <rect
        x="124"
        y="60"
        width="120"
        height="10"
        rx="5"
        fill="#fff"
        fillOpacity="0.08"
      />
      {/* Bars */}
      {bars.map((h, i) => (
        <rect
          key={i}
          x={92 + i * 38}
          y={228 - h}
          width="22"
          height={h}
          rx="4"
          fill={"url(#sv-mkt-bar)"}
        />
      ))}
      {/* Growth curve */}
      <path
        d="M90 196 C 130 190, 150 176, 180 172 S 240 130, 270 116 S 310 92, 318 84"
        stroke={"url(#sv-mkt-line)"}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="318" cy="84" r="10" fill="#9B78FF" fillOpacity="0.25" />
      <circle cx="318" cy="84" r="5" fill="#fff" />
      {/* Floating chips */}
      <g>
        <rect
          x="262"
          y="22"
          width="104"
          height="34"
          rx="17"
          fill="#142A5C"
          stroke="#fff"
          strokeOpacity="0.2"
        />
        <path
          d="M284 44.5 l-6.2-6a3.9 3.9 0 0 1 5.5-5.5l.7.7.7-.7a3.9 3.9 0 0 1 5.5 5.5z"
          fill="#9B78FF"
        />
        <rect
          x="298"
          y="34"
          width="54"
          height="8"
          rx="4"
          fill="#fff"
          fillOpacity="0.35"
        />
      </g>
      <g>
        <rect
          x="30"
          y="232"
          width="138"
          height="36"
          rx="18"
          fill="#142A5C"
          stroke="#fff"
          strokeOpacity="0.2"
        />
        <circle cx="52" cy="249" r="6" stroke="#22C7F5" strokeWidth="2" />
        <line
          x1="56.5"
          y1="253.5"
          x2="61"
          y2="258"
          stroke="#22C7F5"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="70"
          y="245"
          width="82"
          height="8"
          rx="4"
          fill="#fff"
          fillOpacity="0.35"
        />
      </g>
    </svg>
  );
}

function ItArt() {
  const layers = [206, 170, 134];
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      aria-hidden
      fill="none"
    >
      {/* Circuit traces */}
      <path d="M118 170 H70 V110 H44" stroke="#fff" strokeOpacity="0.18" />
      <path d="M118 206 H82 V240 H50" stroke="#fff" strokeOpacity="0.18" />
      <path
        d="M282 170 H330 V96 H352"
        stroke={"url(#sv-it-stroke)"}
        strokeOpacity="0.8"
        strokeDasharray="4 5"
        className="animate-dash"
      />
      <path d="M282 206 H318 V246 H350" stroke="#fff" strokeOpacity="0.18" />
      {[
        [44, 110],
        [50, 240],
        [350, 246],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}${cy}`}
          cx={cx}
          cy={cy}
          r="4"
          fill="#0B1A3A"
          stroke="#fff"
          strokeOpacity="0.4"
        />
      ))}
      {/* Cloud node */}
      <g>
        <circle
          cx="352"
          cy="96"
          r="22"
          fill="#142A5C"
          stroke="#22C7F5"
          strokeOpacity="0.8"
        />
        <path
          d="M343 101h17a5 5 0 0 0 0-10 7 7 0 0 0-13.4-1.6A4.6 4.6 0 0 0 343 101z"
          fill="#22C7F5"
        />
      </g>
      {/* AI chip */}
      <g>
        <rect
          x="22"
          y="38"
          width="48"
          height="48"
          rx="10"
          fill="#142A5C"
          stroke="#fff"
          strokeOpacity="0.22"
        />
        <text
          x="46"
          y="68"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="600"
          fontSize="16"
          fill="#9B78FF"
        >
          AI
        </text>
        {[30, 46, 62].map((x) => (
          <line
            key={x}
            x1={x}
            y1="86"
            x2={x}
            y2="94"
            stroke="#fff"
            strokeOpacity="0.25"
          />
        ))}
      </g>
      {/* Isometric stack */}
      {layers.map((y, i) => {
        const top = i === layers.length - 1;
        return (
          <g key={y}>
            <polygon
              points={`118,${y} 200,${y + 34} 200,${y + 46} 118,${y + 12}`}
              fill="#0F2148"
            />
            <polygon
              points={`282,${y} 200,${y + 34} 200,${y + 46} 282,${y + 12}`}
              fill="#13295A"
            />
            <polygon
              points={`200,${y - 34} 282,${y} 200,${y + 34} 118,${y}`}
              fill={top ? "url(#sv-it-top)" : "#142A5C"}
              stroke={top ? "url(#sv-it-stroke)" : "#fff"}
              strokeOpacity={top ? 1 : 0.2}
              strokeWidth={top ? 1.6 : 1}
            />
          </g>
        );
      })}
      <text
        x="0"
        y="7"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontWeight="600"
        fontSize="24"
        fill="#fff"
        transform="translate(200 134) scale(1 0.62)"
      >
        {"</>"}
      </text>
    </svg>
  );
}
