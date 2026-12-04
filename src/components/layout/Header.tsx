"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { links, mainNav, services, site } from "@/content/site";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const servicesBtnRef = useRef<HTMLButtonElement>(null);
  const mobileBtnRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const openMenu = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    setMenuOpen(true);
  }, []);
  const scheduleClose = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMenuOpen(false), 140);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen((open) => {
        if (open) servicesBtnRef.current?.focus();
        return false;
      });
      setMobileOpen((open) => {
        if (open) mobileBtnRef.current?.focus();
        return false;
      });
    };
    const onPointer = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node))
        setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    if (!mobileOpen) return;
    mobilePanelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setMobileOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [mobileOpen]);

  const closeAll = () => {
    setMenuOpen(false);
    setMobileOpen(false);
  };

  const solid = scrolled || mobileOpen || menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
          solid
            ? "border-b border-line/80 bg-white/90 shadow-[0_8px_30px_-18px_rgb(11_26_58/0.25)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <Container className="relative">
          <div
            className={cn(
              "flex items-center justify-between gap-3 transition-[height] sm:gap-6 duration-300",
              scrolled || mobileOpen ? "h-16" : "h-[76px]",
            )}
          >
            <Logo priority className="h-8 min-[400px]:h-9 sm:h-10 lg:h-12" />

            {/* Desktop navigation */}
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {mainNav.map((item) =>
                  item.hasMenu ? (
                    <li key={item.label}>
                      <div
                        ref={menuRef}
                        onMouseEnter={openMenu}
                        onMouseLeave={scheduleClose}
                        onBlur={(e) => {
                          if (
                            !e.currentTarget.contains(
                              e.relatedTarget as Node | null,
                            )
                          )
                            setMenuOpen(false);
                        }}
                      >
                        <button
                          ref={servicesBtnRef}
                          type="button"
                          aria-expanded={menuOpen}
                          aria-controls="services-menu"
                          onClick={() => setMenuOpen((v) => !v)}
                          className={cn(
                            "group relative inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-[15px] font-medium transition-colors",
                            menuOpen || pathname.startsWith("/services")
                              ? "text-navy-900"
                              : "text-navy-900/75 hover:text-navy-900",
                          )}
                        >
                          {item.label}
                          <ChevronDown
                            aria-hidden
                            className={cn(
                              "size-4 transition-transform duration-200",
                              menuOpen && "rotate-180",
                            )}
                          />
                        </button>
                        <ServicesMenu open={menuOpen} onNavigate={closeAll} />
                      </div>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <NavLink href={item.href} active={pathname === item.href}>
                        {item.label}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp (opens in a new tab)"
                className="hidden size-11 items-center justify-center rounded-md text-navy-900/70 transition-colors hover:bg-mist-100 hover:text-[#1aa851] sm:inline-flex"
              >
                <WhatsAppIcon className="size-[19px]" />
              </a>
              <Button
                href={links.quote}
                className="h-10 whitespace-nowrap px-4 text-sm sm:h-11 sm:px-5 sm:text-[15px] [&>svg]:hidden sm:[&>svg]:block"
              >
                Get a Quote
              </Button>
              <button
                ref={mobileBtnRef}
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                onClick={() => setMobileOpen((v) => !v)}
                className="inline-flex size-11 items-center justify-center rounded-md text-navy-900 ring-1 ring-inset ring-line transition-colors hover:bg-mist-100 lg:hidden"
              >
                {mobileOpen ? (
                  <X className="size-5" />
                ) : (
                  <Menu className="size-5" />
                )}
              </button>
            </div>
          </div>
        </Container>
      </header>
      {/* Mobile navigation */}
      <div
        ref={mobilePanelRef}
        id="mobile-menu"
        hidden={!mobileOpen}
        className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <Container className="flex min-h-full flex-col pb-8 pt-4">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-line">
              {mainNav.map((item) =>
                item.hasMenu ? (
                  <li key={item.label}>
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((v) => !v)}
                      className="flex w-full items-center justify-between py-5 font-display text-2xl font-medium text-navy-900"
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden
                        className={cn(
                          "size-5 text-ink-500 transition-transform",
                          mobileServicesOpen && "rotate-180",
                        )}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <ul className="space-y-1 pb-5">
                        <li>
                          <Link
                            href={links.services}
                            onClick={closeAll}
                            aria-current={
                              pathname === links.services ? "page" : undefined
                            }
                            className="flex items-center justify-between rounded-lg p-3 text-[15px] font-semibold text-electric-600 transition-colors hover:bg-mist-50"
                          >
                            All services overview
                            <ArrowRight aria-hidden className="size-4" />
                          </Link>
                        </li>
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={s.href}
                              onClick={closeAll}
                              aria-current={
                                pathname === s.href ? "page" : undefined
                              }
                              className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-mist-50"
                            >
                              <span className="flex size-10 items-center justify-center rounded-lg bg-electric-50 text-electric-600">
                                <s.icon className="size-5" aria-hidden />
                              </span>
                              <span>
                                <span className="block font-semibold text-navy-900">
                                  {s.title}
                                </span>
                                <span className="block text-sm text-ink-500">
                                  {s.tag}
                                </span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="block py-5 font-display text-2xl font-medium text-navy-900"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="mt-auto space-y-3 pt-10">
            <Button
              href={links.quote}
              size="lg"
              className="w-full"
              onClick={closeAll}
            >
              Get a Quote
            </Button>
            <Button
              href={links.whatsapp}
              variant="secondary"
              size="lg"
              className="w-full"
              icon={<WhatsAppIcon className="size-[18px] text-[#1aa851]" />}
            >
              WhatsApp {site.phoneDisplay}
            </Button>
            <a
              href={links.email}
              className="flex items-center justify-center gap-2 pt-2 text-sm text-ink-500"
            >
              <Mail className="size-4" aria-hidden /> {site.email}
            </a>
          </div>
        </Container>
      </div>
    </>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative inline-flex rounded-md px-4 py-2 text-[15px] font-medium transition-colors",
        active ? "text-navy-900" : "text-navy-900/75 hover:text-navy-900",
      )}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "bg-brand-gradient absolute inset-x-4 -bottom-0.5 h-[2px] origin-left rounded-full transition-transform duration-300",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </Link>
  );
}

function ServicesMenu({
  open,
  onNavigate,
}: {
  open: boolean;
  onNavigate: () => void;
}) {
  return (
    <div
      id="services-menu"
      className={cn(
        "absolute inset-x-5 top-full pt-2 sm:inset-x-8",
        // Becomes visible (and focusable) instantly on open; hides only after the fade-out
        open
          ? "visible translate-y-0 opacity-100 [transition:opacity_200ms,translate_200ms,visibility_0s]"
          : "invisible -translate-y-1 opacity-0 [transition:opacity_200ms,translate_200ms,visibility_0s_200ms]",
      )}
    >
      <div className="grid grid-cols-[1fr_1fr_1fr_260px] overflow-hidden rounded-xl border border-line bg-white shadow-[0_30px_70px_-30px_rgb(11_26_58/0.35)]">
        {services.map((s, i) => (
          <Link
            key={s.slug}
            href={s.href}
            onClick={onNavigate}
            className={cn(
              "group/item flex flex-col p-7 transition-colors hover:bg-mist-50",
              i > 0 && "border-l border-line",
            )}
          >
            <span className="flex size-11 items-center justify-center rounded-lg bg-electric-50 text-electric-600 transition-colors group-hover/item:bg-electric-600 group-hover/item:text-white">
              <s.icon className="size-5" aria-hidden />
            </span>
            <span className="mt-5 flex items-center gap-1.5 font-display text-[17px] font-semibold text-navy-900">
              {s.title}
              <ArrowUpRight
                aria-hidden
                className="size-4 opacity-0 transition-all group-hover/item:translate-x-0.5 group-hover/item:opacity-100"
              />
            </span>
            <span className="mt-2 text-sm leading-relaxed text-ink-500">
              {s.short}
            </span>
            <ul className="mt-5 space-y-2 border-t border-line pt-5">
              {s.highlights.slice(0, 4).map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-2.5 text-[13.5px] text-ink-700"
                >
                  <span
                    aria-hidden
                    className="size-1 rounded-full bg-electric-500"
                  />
                  {h}
                </li>
              ))}
            </ul>
          </Link>
        ))}
        <div className="relative isolate flex flex-col justify-between overflow-hidden bg-navy-900 p-7 text-white">
          <div
            aria-hidden
            className="bg-grid-light absolute inset-0 -z-10 opacity-60"
          />
          <div
            aria-hidden
            className="absolute -right-16 -top-16 -z-10 size-48 rounded-full bg-violet-500/40 blur-3xl"
          />
          <div>
            <p className="font-display text-lg font-semibold leading-snug">
              Not sure where to start?
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Tell us about your goals and we&apos;ll recommend the right mix of
              services.
            </p>
          </div>
          <div className="mt-8 space-y-3">
            <Link
              href={links.services}
              onClick={onNavigate}
              className="group/cta flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white"
            >
              All services overview
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover/cta:translate-x-1"
              />
            </Link>
            <Link
              href={links.contact}
              onClick={onNavigate}
              className="group/cta flex items-center gap-2 text-sm font-semibold text-white"
            >
              Talk to our team
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover/cta:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
