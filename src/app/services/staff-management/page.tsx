import type { Metadata } from "next";
import {
  EngagementModels,
  Industries,
  RecruitmentProcess,
  StaffHero,
  StaffPillars,
  StaffServices,
} from "@/components/pages/staff/StaffSections";
import { FAQ } from "@/components/sections/FAQ";
import { ServiceEnquiry } from "@/components/sections/ServiceEnquiry";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { JsonLd } from "@/components/ui/JsonLd";
import { staffPage } from "@/content/pages/staff-management";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
  serviceJsonLd,
} from "@/lib/seo";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Staff Management", href: staffPage.path },
];

export const metadata: Metadata = pageMetadata({
  ...staffPage.meta,
  path: staffPage.path,
});

export default function StaffManagementPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Staff Management",
            description: staffPage.meta.description,
            path: staffPage.path,
            offers: staffPage.services.map((s) => s.title),
          }),
          faqJsonLd(staffPage.faqs),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <StaffHero crumbs={crumbs} />
      <StaffServices />
      <EngagementModels />
      <StaffPillars />
      <RecruitmentProcess />
      <Industries />
      <FAQ
        id="staff-faq"
        items={staffPage.faqs}
        intro="Answers to common questions about our staffing and workforce solutions."
      />
      <ServiceEnquiry
        id="staff-enquiry"
        eyebrow="Staffing enquiry"
        title="Find the Right Talent for Your Business."
        text="Tell us about the roles you need to fill. We'll come back with a recommended approach and a clear quote."
        points={[
          "A no-obligation conversation about your needs",
          "Solutions tailored to your roles and budget",
          "Temporary, permanent or outsourced options",
        ]}
        service="staff-management"
        defaultSubject="Staffing enquiry"
        messagePlaceholder={
          "e.g. 6 warehouse associates for 3 months from March, or a permanent accountant for our Dubai office."
        }
        tone="mist"
      />
      <RelatedServices
        current="staff"
        intro="Growing your team often goes hand in hand with growing your brand and modernising your systems."
      />
    </>
  );
}
