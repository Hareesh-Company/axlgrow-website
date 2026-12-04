"use client";

import { useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { itPage } from "@/content/pages/it-services";
import { cn } from "@/lib/cn";

/** Accessible tabbed explorer for the seven IT services (arrow keys move between tabs). */
export function ServiceExplorer() {
  const { services } = itPage;
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = services[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    let next: number | null = null;
    if (e.key in keys)
      next = (i + keys[e.key] + services.length) % services.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = services.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div
        role="tablist"
        aria-label="IT services"
        aria-orientation="vertical"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {services.map((svc, i) => {
          const on = i === active;
          return (
            <button
              key={svc.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`tab-${svc.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`panel-${svc.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "group flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-[14.5px] font-semibold transition-all duration-200 lg:py-3.5",
                on
                  ? "bg-navy-900 text-white shadow-[0_16px_30px_-18px_rgb(11_26_58/0.7)]"
                  : "bg-mist-50 text-ink-700 hover:bg-mist-100 hover:text-navy-900 lg:bg-transparent",
              )}
            >
              <svc.icon
                aria-hidden
                className={cn(
                  "size-[18px] shrink-0",
                  on ? "text-cyan-400" : "text-electric-600",
                )}
              />
              <span className="whitespace-nowrap lg:whitespace-normal">
                {svc.title}
              </span>
              <ArrowRight
                aria-hidden
                className={cn(
                  "ml-auto hidden size-4 transition-all lg:block",
                  on ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0",
                )}
              />
            </button>
          );
        })}
      </div>

      <div
        key={s.id}
        id={`panel-${s.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${s.id}`}
        className="animate-rise relative overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-[0_40px_80px_-50px_rgb(11_26_58/0.35)] sm:p-10 lg:col-span-8"
      >
        <div
          aria-hidden
          className="absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgb(31_91_255/0.12),transparent_65%)]"
        />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xl">
            <p className="font-display text-sm font-semibold text-electric-600">
              0{active + 1} / 0{services.length}
            </p>
            <h3 className="mt-3 font-display text-[clamp(1.5rem,1.25rem+1vw,2rem)] font-semibold leading-tight tracking-[-0.02em] text-navy-900">
              {s.title}
            </h3>
            <p className="mt-4 text-[16.5px] leading-relaxed text-ink-500">
              {s.summary}
            </p>
          </div>
          <span className="relative flex size-20 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-cyan-400">
            <span className="bg-brand-gradient absolute inset-0 rounded-2xl opacity-25" />
            <s.icon aria-hidden className="relative size-9" strokeWidth={1.5} />
          </span>
        </div>

        <div className="relative mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
          <div>
            <h4 className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-500">
              Typical use cases
            </h4>
            <ul className="mt-4 space-y-3">
              {s.useCases.map((u) => (
                <li
                  key={u}
                  className="flex items-start gap-3 text-[15px] font-medium text-navy-900"
                >
                  <span
                    aria-hidden
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-electric-600"
                  />
                  {u}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-500">
              What&apos;s included
            </h4>
            <ul className="mt-4 space-y-3">
              {s.includes.map((u) => (
                <li
                  key={u}
                  className="flex items-start gap-3 text-[15px] font-medium text-navy-900"
                >
                  <Check
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 text-electric-600"
                    strokeWidth={3}
                  />
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
