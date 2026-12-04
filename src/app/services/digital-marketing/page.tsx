import type { Metadata } from "next";
import {
  GrowthLoop,
  MarketingHero,
  MarketingProcess,
  MarketingServices,
} from "@/components/pages/marketing/MarketingSections";
import { FAQ } from "@/components/sections/FAQ";
import { ServiceEnquiry } from "@/components/sections/ServiceEnquiry";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { JsonLd } from "@/components/ui/JsonLd";
import { marketingPage } from "@/content/pages/digital-marketing";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
  serviceJsonLd,
} from "@/lib/seo";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Digital Marketing", href: marketingPage.path },
];

export const metadata: Metadata = pageMetadata({
  ...marketingPage.meta,
  path: marketingPage.path,
});

export default function DigitalMarketingPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Digital Marketing",
            description: marketingPage.meta.description,
            path: marketingPage.path,
            offers: marketingPage.services.map((s) => s.title),
          }),
          faqJsonLd(marketingPage.faqs),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <MarketingHero crumbs={crumbs} />
      <GrowthLoop />
      <MarketingServices />
      <MarketingProcess />
      <FAQ
        id="marketing-faq"
        layout="centered"
        className="bg-mist-50"
        items={marketingPage.faqs}
        intro="What businesses usually ask before starting with digital marketing."
      />
      <ServiceEnquiry
        id="marketing-enquiry"
        eyebrow="Digital marketing enquiry"
        title="Let's Grow Your Digital Presence."
        text="Share your goals and where you are today. We'll suggest the right mix of channels and a clear plan to get started."
        points={[
          "A recommendation shaped around your goals",
          "One team across brand, web, content and ads",
          "Clear reporting on what's working",
        ]}
        service="digital-marketing"
        defaultSubject="Digital marketing enquiry"
        messagePlaceholder={
          "e.g. We're a new café in Dubai and want to build our Instagram and appear on Google Maps."
        }
        tone="gradient"
      />
      <RelatedServices
        current="marketing"
        intro="More enquiries mean you may need more people, and better systems to serve them. We can help with both."
      />
    </>
  );
}
