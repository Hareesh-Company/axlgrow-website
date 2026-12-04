import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Services } from "@/components/sections/Services";
import { Approach } from "@/components/sections/Approach";
import { CallToAction } from "@/components/sections/CallToAction";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
];

export const metadata: Metadata = pageMetadata({
  title: "Services: Staff Management, Digital Marketing & IT",
  description:
    "Explore AXLGROW Technologies' business solutions: staff management, digital marketing and IT services for startups, SMEs and large organisations, from Dubai.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <section
        aria-labelledby="services-hub-page-title"
        className="relative isolate overflow-hidden pb-4 pt-32 lg:pt-40"
      >
        <div
          aria-hidden
          className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent_75%)]"
        />
        <Container className="max-w-4xl text-center">
          <Breadcrumbs
            items={crumbs}
            className="animate-rise flex justify-center"
          />
          <h1
            id="services-hub-page-title"
            className="animate-rise text-display mt-8 font-display font-semibold text-navy-900 [animation-delay:80ms]"
          >
            Business solutions,{" "}
            <span className="text-gradient">under one roof.</span>
          </h1>
          <p className="animate-rise mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink-500 [animation-delay:160ms]">
            People, marketing and technology: three disciplines that help
            businesses of every size build stronger teams, reach more customers
            and run more efficiently.
          </p>
          <div className="animate-rise mt-10 flex justify-center [animation-delay:220ms]">
            <Button href="/contact" size="lg">
              Talk to our team
            </Button>
          </div>
        </Container>
      </section>
      <Services id="services-overview" />
      <Approach id="services-approach" />
      <CallToAction id="services-contact" />
    </>
  );
}
