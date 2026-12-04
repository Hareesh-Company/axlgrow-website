import { ArrowUp, Heart, MessageCircle, Search, Send } from "lucide-react";

/**
 * Digital Marketing hero composition: a website in a browser, a social post on a phone,
 * a search result and a brand palette, showing the channels working together.
 * Purely illustrative, with no metrics or claims.
 */
export function DigitalCollage() {
  return (
    <div className="relative mx-auto w-full max-w-[1000px] px-2 pb-6 sm:px-10">
      <div
        aria-hidden
        className="absolute inset-x-[15%] top-[10%] h-[80%] rounded-full bg-[radial-gradient(ellipse,rgb(124_77_255/0.22),transparent_65%)] blur-3xl"
      />

      {/* Browser */}
      <div className="relative overflow-hidden rounded-xl border border-line bg-white shadow-[0_50px_100px_-50px_rgb(11_26_58/0.45)] sm:rounded-2xl">
        <div className="flex items-center gap-2 border-b border-line bg-mist-50 px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 h-5 flex-1 rounded-md bg-white ring-1 ring-line sm:max-w-xs" />
        </div>
        <div className="grid gap-4 p-4 sm:grid-cols-5 sm:gap-6 sm:p-8">
          <div className="sm:col-span-3">
            <div className="flex items-center justify-between">
              <span className="h-3 w-16 rounded bg-navy-900" />
              <span className="hidden gap-3 sm:flex">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-2 w-10 rounded bg-mist-100" />
                ))}
              </span>
            </div>
            <div className="mt-6 space-y-2.5 sm:mt-10">
              <span className="block h-4 w-[85%] rounded bg-navy-900 sm:h-6" />
              <span className="bg-brand-gradient block h-4 w-[60%] rounded sm:h-6" />
            </div>
            <div className="mt-4 space-y-2">
              <span className="block h-2 w-[90%] rounded bg-mist-100" />
              <span className="block h-2 w-[75%] rounded bg-mist-100" />
            </div>
            <div className="mt-6 flex gap-2">
              <span className="h-7 w-24 rounded-md bg-electric-600 sm:h-9" />
              <span className="h-7 w-20 rounded-md ring-1 ring-line sm:h-9" />
            </div>
          </div>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-xl bg-navy-900 sm:col-span-2 sm:block">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgb(34_199_245/0.5),transparent_55%),radial-gradient(circle_at_80%_80%,rgb(124_77_255/0.55),transparent_55%)]" />
            <div className="bg-grid-light absolute inset-0" />
          </div>
          <div className="grid grid-cols-3 gap-3 sm:col-span-5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-line p-3">
                <span className="block size-6 rounded-md bg-electric-50" />
                <span className="mt-3 block h-2 w-[80%] rounded bg-navy-900/80" />
                <span className="mt-2 block h-1.5 w-full rounded bg-mist-100" />
                <span className="mt-1.5 hidden h-1.5 w-[70%] rounded bg-mist-100 sm:block" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Phone with social post */}
      <div className="animate-float absolute -bottom-6 right-0 w-[32%] max-w-[210px] rounded-[26px] border-[6px] border-navy-900 bg-white shadow-[0_40px_70px_-30px_rgb(11_26_58/0.55)] sm:-right-2">
        <div className="p-2.5 sm:p-3">
          <div className="flex items-center gap-2">
            <span className="bg-brand-gradient size-6 rounded-full" />
            <span className="h-2 w-14 rounded bg-navy-900/80" />
          </div>
          <div className="relative mt-2.5 aspect-square overflow-hidden rounded-lg bg-navy-900">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgb(124_77_255/0.7),transparent_60%),radial-gradient(circle_at_20%_80%,rgb(34_199_245/0.55),transparent_55%)]" />
            <span className="absolute bottom-2 left-2 h-2 w-[55%] rounded bg-white/80" />
          </div>
          <div className="mt-2.5 flex items-center gap-2.5 text-navy-900">
            <Heart
              aria-hidden
              className="size-4 fill-[#ff4d6d] text-[#ff4d6d]"
            />
            <MessageCircle aria-hidden className="size-4" />
            <Send aria-hidden className="size-4" />
          </div>
          <span className="mt-2 block h-1.5 w-[85%] rounded bg-mist-100" />
          <span className="mt-1.5 block h-1.5 w-[60%] rounded bg-mist-100" />
        </div>
      </div>

      {/* Search result */}
      <div
        className="animate-float absolute -bottom-8 left-0 hidden w-[40%] max-w-[300px] rounded-xl border border-line bg-white p-4 shadow-[0_30px_60px_-30px_rgb(11_26_58/0.45)] sm:block sm:-left-4"
        style={{ animationDelay: "-2.5s" }}
      >
        <div className="flex items-center gap-2 rounded-full bg-mist-50 px-3 py-2 ring-1 ring-line">
          <Search aria-hidden className="size-3.5 text-ink-500" />
          <span className="text-[12px] text-ink-500">
            your service in Dubai
          </span>
        </div>
        <div className="mt-3 rounded-lg bg-electric-50/70 p-3 ring-1 ring-electric-100">
          <div className="flex items-center justify-between">
            <span className="h-1.5 w-20 rounded bg-emerald-500/60" />
            <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500 text-white">
              <ArrowUp aria-hidden className="size-3" strokeWidth={3} />
            </span>
          </div>
          <span className="mt-2 block h-2.5 w-[80%] rounded bg-electric-600" />
          <span className="mt-2 block h-1.5 w-full rounded bg-ink-500/20" />
          <span className="mt-1 block h-1.5 w-[70%] rounded bg-ink-500/20" />
        </div>
      </div>

      {/* Brand palette */}
      <div
        className="animate-float absolute -top-7 right-[10%] hidden items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 shadow-[0_24px_50px_-26px_rgb(11_26_58/0.4)] md:flex"
        style={{ animationDelay: "-4.5s" }}
      >
        <span className="font-display text-2xl font-semibold text-navy-900">
          Aa
        </span>
        <span className="h-8 w-px bg-line" />
        <span className="flex gap-1.5">
          {[
            "bg-navy-900",
            "bg-electric-600",
            "bg-violet-500",
            "bg-cyan-400",
          ].map((c) => (
            <span
              key={c}
              className={`size-6 rounded-full ${c} ring-2 ring-white`}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
