import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { links } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden pb-28 pt-40 lg:pt-48">
      <div
        aria-hidden
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      <Container className="max-w-2xl text-center">
        <p className="text-gradient font-display text-7xl font-semibold">404</p>
        <h1 className="text-h2 mt-6 font-display font-semibold text-navy-900">
          This page isn&apos;t available yet
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[16.5px] leading-relaxed text-ink-500">
          The page you&apos;re looking for doesn&apos;t exist or is still being
          prepared. In the meantime, we&apos;re happy to help directly.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/">Back to home</Button>
          <Button
            href={links.whatsapp}
            variant="secondary"
            icon={<WhatsAppIcon className="size-[18px] text-[#1aa851]" />}
          >
            Chat on WhatsApp
          </Button>
        </div>
      </Container>
    </section>
  );
}
