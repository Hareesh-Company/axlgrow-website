import { cn } from "@/lib/cn";

/** Small uppercase label above headings, with a gradient tick. */
export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 text-[12.5px] font-semibold uppercase tracking-[0.16em]",
        tone === "light" ? "text-electric-600" : "text-electric-400",
        className,
      )}
    >
      <span aria-hidden className="bg-brand-gradient h-px w-8" />
      {children}
    </p>
  );
}
