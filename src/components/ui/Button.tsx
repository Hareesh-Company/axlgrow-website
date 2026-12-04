import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "light" | "outline-light";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-electric-600 text-white shadow-[0_10px_30px_-12px_rgb(31_91_255/0.65)] hover:bg-electric-700 hover:shadow-[0_14px_34px_-12px_rgb(31_91_255/0.75)]",
  secondary:
    "bg-white text-navy-900 ring-1 ring-inset ring-line hover:ring-navy-900/40",
  light: "bg-white text-navy-900 hover:bg-electric-50",
  "outline-light":
    "text-white ring-1 ring-inset ring-white/25 hover:bg-white/[0.06] hover:ring-white/50",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-13 px-7 text-[15.5px]",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  /** Show the sliding arrow (default true). Pass false to hide or provide `icon`. */
  arrow?: boolean;
  icon?: React.ReactNode;
  className?: string;
  external?: boolean;
  onClick?: () => void;
  "aria-label"?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = true,
  icon,
  className,
  external,
  ...rest
}: Props) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-md font-semibold tracking-[-0.005em] transition-all duration-200 ease-out",
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && !icon && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  );

  // External links and in-page anchors (#id) use a plain <a>; the browser
  // handles anchor scrolling natively.
  const isExternal = external ?? /^(https?:|mailto:|tel:|#)/.test(href);
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}
