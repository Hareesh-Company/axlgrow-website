import type { Metadata } from "next";
import {
  DeliveryPipeline,
  EngineeringPrinciples,
  ItHero,
  ItOutcomes,
  ItServices,
} from "@/components/pages/it/ItSections";
import { FAQ } from "@/components/sections/FAQ";
import { ServiceEnquiry } from "@/components/sections/ServiceEnquiry";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { JsonLd } from "@/components/ui/JsonLd";
import { itPage } from "@/content/pages/it-services";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
  serviceJsonLd,
} from "@/lib/seo";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "IT Services", href: itPage.path },
];

export const metadata: Metadata = pageMetadata({
  ...itPage.meta,
  path: itPage.path,
});

export default function ItServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: "IT Services",
            description: itPage.meta.description,
            path: itPage.path,
            offers: itPage.services.map((s) => s.title),
          }),
          faqJsonLd(itPage.faqs),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <ItHero crumbs={crumbs} />
      <ItOutcomes />
      <ItServices />
      <DeliveryPipeline />
      <EngineeringPrinciples />
      <FAQ
        id="it-faq"
        items={itPage.faqs}
        intro="Common questions about working with us on technology projects."
      />
      <ServiceEnquiry
        id="it-enquiry"
        eyebrow="Project enquiry"
        title="Let's Build What's Next."
        text="Tell us about the problem you want to solve or the idea you want to build. We'll help you shape the right solution."
        points={[
          "A discovery conversation, with no obligation",
          "Clear scope, timeline and estimate",
          "Built to scale as your business grows",
        ]}
        service="it-services"
        defaultSubject="IT project enquiry"
        messagePlaceholder={
          "e.g. We manage bookings in spreadsheets and want a web system with a mobile app for our team."
        }
        tone="navy"
      />
      <RelatedServices
        current="it"
        intro="New technology works best with the right people to run it and the right marketing to bring customers to it."
      />
    </>
  );
}
