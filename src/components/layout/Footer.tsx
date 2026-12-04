import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { links, mainNav, services, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div
        aria-hidden
        className="bg-brand-gradient absolute inset-x-0 top-0 h-px opacity-70"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 left-1/2 -z-10 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-electric-600/15 blur-[120px]"
      />

      <Container className="grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="md:col-span-12 lg:col-span-4">
          <Logo tone="dark" className="h-11" />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/60">
            A Dubai-based business solutions partner bringing together staff
            management, digital marketing and IT services to help businesses
            grow.
          </p>
          <p className="mt-6 text-sm font-medium tracking-[0.12em] text-white/80">
            Innovate <span className="text-cyan-400">•</span> Elevate{" "}
            <span className="text-violet-400">•</span> Grow
          </p>
          {site.socials.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/60 hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <FooterColumn
          title="Quick links"
          className="md:col-span-3 lg:col-span-2"
        >
          {mainNav.map((n) => (
            <FooterLink key={n.href} href={n.href}>
              {n.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Services" className="md:col-span-4 lg:col-span-3">
          {services.map((s) => (
            <FooterLink key={s.slug} href={s.href}>
              {s.title}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Contact" className="md:col-span-5 lg:col-span-3">
          <li>
            <a
              href={links.email}
              className="group flex items-start gap-3 text-[15px] text-white/70 transition-colors hover:text-white"
            >
              <Mail
                aria-hidden
                className="mt-0.5 size-[18px] shrink-0 text-electric-400"
              />
              <span className="break-all">{site.email}</span>
            </a>
          </li>
          <li>
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-[15px] text-white/70 transition-colors hover:text-white"
            >
              <WhatsAppIcon className="mt-0.5 size-[18px] shrink-0 text-electric-400" />
              <span>{site.phoneDisplay}</span>
            </a>
          </li>
          <li className="flex items-start gap-3 text-[15px] text-white/70">
            <MapPin
              aria-hidden
              className="mt-0.5 size-[18px] shrink-0 text-electric-400"
            />
            <span>{site.location}</span>
          </li>
        </FooterColumn>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <p>{site.location}</p>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-white/55">
        {title}
      </h2>
      <ul className="mt-5 space-y-3.5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="text-[15px] text-white/70 transition-colors hover:text-white"
      >
        {children}
      </Link>
    </li>
  );
}
