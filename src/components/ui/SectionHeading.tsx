import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  text?: React.ReactNode;
  id?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

/** Eyebrow + H2 + supporting copy, used to open most sections. */
export function SectionHeading({
  eyebrow,
  title,
  text,
  id,
  align = "left",
  tone = "light",
  className,
}: Props) {
  const center = align === "center";
  return (
    <div className={cn(center && "mx-auto max-w-2xl text-center", className)}>
      {eyebrow && (
        <Eyebrow tone={tone} className={cn(center && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2
        id={id}
        className={cn(
          "text-h2 font-display font-semibold",
          eyebrow && "mt-6",
          tone === "light" ? "text-navy-900" : "text-white",
        )}
      >
        {title}
      </h2>
      {text && (
        <p
          className={cn(
            "mt-6 max-w-xl text-[16.5px] leading-relaxed",
            center && "mx-auto",
            tone === "light" ? "text-ink-500" : "text-white/65",
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}
