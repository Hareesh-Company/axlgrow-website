import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Services } from "@/components/sections/Services";
import { WhyAxlgrow } from "@/components/sections/WhyAxlgrow";
import { Approach } from "@/components/sections/Approach";
import { CallToAction } from "@/components/sections/CallToAction";
import { site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    locale: "en_AE",
    title: "AXLGROW Technologies | Innovate • Elevate • Grow",
    description: site.description,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <WhyAxlgrow />
      <Approach />
      <CallToAction />
    </>
  );
}
