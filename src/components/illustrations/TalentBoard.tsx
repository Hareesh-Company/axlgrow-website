import { Check, SlidersHorizontal, UserRound, Users } from "lucide-react";

const roles = [
  {
    role: "Site supervisor",
    model: "Permanent",
    status: "Shortlist ready",
    tone: "bg-emerald-500",
    g: "from-cyan-400 to-electric-600",
  },
  {
    role: "Warehouse associates ×6",
    model: "Temporary",
    status: "Screening",
    tone: "bg-amber-400",
    g: "from-electric-500 to-violet-500",
  },
  {
    role: "Customer service team",
    model: "Outsourced",
    status: "Onboarding",
    tone: "bg-electric-500",
    g: "from-violet-400 to-electric-600",
  },
  {
    role: "Accountant",
    model: "Permanent",
    status: "Sourcing",
    tone: "bg-slate-300",
    g: "from-cyan-300 to-electric-500",
  },
];

/** Staff Management hero visual: an illustrative workforce plan with a candidate profile. */
export function TalentBoard() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-36 pt-6 sm:pb-32">
      <div
        aria-hidden
        className="absolute inset-x-[10%] top-[10%] h-[70%] rounded-full bg-[radial-gradient(circle,rgb(34_199_245/0.22),transparent_65%)] blur-2xl"
      />

      {/* Workforce plan */}
      <div className="relative rounded-2xl border border-line bg-white shadow-[0_40px_80px_-40px_rgb(11_26_58/0.35)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-navy-900 text-white">
              <Users aria-hidden className="size-4" />
            </span>
            <div>
              <p className="font-display text-[15px] font-semibold text-navy-900">
                Workforce plan
              </p>
              <p className="text-[12px] text-ink-500">Example engagement</p>
            </div>
          </div>
          <span className="hidden items-center gap-1.5 rounded-full bg-mist-100 px-3 py-1 text-[12px] font-medium text-ink-700 sm:inline-flex">
            <SlidersHorizontal aria-hidden className="size-3.5" /> Flexible mix
          </span>
        </div>
        <ul className="divide-y divide-line">
          {roles.map((r) => (
            <li
              key={r.role}
              className="flex items-center gap-3 px-5 py-3.5 sm:gap-4 sm:px-6"
            >
              <span
                className={`size-9 shrink-0 rounded-full bg-gradient-to-br ${r.g}`}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-semibold text-navy-900">
                  {r.role}
                </p>
                <p className="text-[12px] text-ink-500">{r.model}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-medium text-ink-700">
                <span className={`size-2 rounded-full ${r.tone}`} />
                {r.status}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Candidate profile */}
      <div className="animate-float absolute bottom-0 right-0 w-[70%] max-w-[270px] sm:right-[-4%] rounded-xl border border-line bg-white/95 p-4 shadow-[0_30px_60px_-30px_rgb(11_26_58/0.45)] backdrop-blur">
        <div className="flex items-center gap-3">
          <span className="relative flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-electric-600 text-white">
            <UserRound aria-hidden className="size-5" />
            <span className="absolute -bottom-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-emerald-500 ring-2 ring-white">
              <Check
                aria-hidden
                className="size-2.5 text-white"
                strokeWidth={3}
              />
            </span>
          </span>
          <div>
            <p className="text-[13.5px] font-semibold text-navy-900">
              Candidate profile
            </p>
            <p className="text-[12px] text-ink-500">Site supervisor</p>
          </div>
        </div>
        <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
          {["Skills assessed", "Interview completed", "References checked"].map(
            (t) => (
              <li
                key={t}
                className="flex items-center gap-2 text-[12.5px] text-ink-700"
              >
                <Check
                  aria-hidden
                  className="size-3.5 text-electric-600"
                  strokeWidth={3}
                />
                {t}
              </li>
            ),
          )}
        </ul>
      </div>

      {/* Engagement chips */}
      <div
        className="animate-float absolute bottom-3 left-2 hidden flex-col gap-2 sm:flex"
        style={{ animationDelay: "-3s" }}
      >
        {["Temporary", "Permanent", "Outsourced"].map((t, i) => (
          <span
            key={t}
            className={`w-fit rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold shadow-[0_12px_30px_-14px_rgb(11_26_58/0.4)] ${
              i === 1
                ? "bg-navy-900 text-white"
                : "border border-line bg-white text-navy-900"
            }`}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
