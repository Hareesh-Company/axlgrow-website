import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import logoLight from "../../../public/brand/logo-on-light.png";
import logoDark from "../../../public/brand/logo-on-dark.png";

export function Logo({
  tone = "light",
  className,
  priority,
}: {
  /** "light" = for light backgrounds (navy wordmark); "dark" = for navy backgrounds */
  tone?: "light" | "dark";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="AXLGROW Technologies — home"
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      <Image
        src={tone === "light" ? logoLight : logoDark}
        alt="AXLGROW Technologies"
        priority={priority}
        sizes="(min-width: 1024px) 220px, 180px"
        className="h-full w-auto"
      />
    </Link>
  );
}
