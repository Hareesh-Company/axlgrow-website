import type { Metadata } from "next";
import {
  AboutHero,
  BusinessApproach,
  CoreValues,
  Divisions,
  MissionVision,
  TaglineMeaning,
  WhoWeAre,
} from "@/components/pages/about/AboutSections";
import { CallToAction } from "@/components/sections/CallToAction";
import { JsonLd } from "@/components/ui/JsonLd";
import { aboutPage } from "@/content/pages/about";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "About Us", href: aboutPage.path },
];

export const metadata: Metadata = pageMetadata({
  ...aboutPage.meta,
  path: aboutPage.path,
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <AboutHero crumbs={crumbs} />
      <WhoWeAre />
      <MissionVision />
      <TaglineMeaning />
      <CoreValues />
      <BusinessApproach />
      <Divisions />
      <CallToAction id="about-contact" />
    </>
  );
}
