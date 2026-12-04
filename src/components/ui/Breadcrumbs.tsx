import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type Crumb = { label: string; href: string };

export function Breadcrumbs({
  items,
  tone = "light",
  className,
}: {
  items: Crumb[];
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5 text-[13px] font-medium",
          tone === "light" ? "text-ink-500" : "text-white/55",
        )}
      >
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.href} className="flex items-center gap-1.5">
              {last ? (
                <span
                  aria-current="page"
                  className={tone === "light" ? "text-navy-900" : "text-white"}
                >
                  {c.label}
                </span>
              ) : (
                <>
                  <Link
                    href={c.href}
                    className={cn(
                      "transition-colors",
                      tone === "light"
                        ? "hover:text-navy-900"
                        : "hover:text-white",
                    )}
                  >
                    {c.label}
                  </Link>
                  <ChevronRight aria-hidden className="size-3.5 opacity-60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
