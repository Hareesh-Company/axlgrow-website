import { services, site } from "@/content/site";

/** Organization + ProfessionalService structured data for search engines. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    logo: `${site.url}/brand/logo-on-light.png`,
    image: `${site.url}/brand/logo-on-light.png`,
    email: site.email,
    telephone: site.phoneE164,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressCountry: site.country,
    },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Business solutions",
      itemListElement: services.map((s) => ({
        "@type": "OfferCatalog",
        name: s.title,
        itemListElement: s.highlights.map((h) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: h },
        })),
      })),
    },
    ...(site.socials.length ? { sameAs: site.socials.map((s) => s.href) } : {}),
  };
}

type Crumb = { label: string; href: string };

export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: new URL(c.href, site.url).toString(),
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  offers: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.name,
    description: opts.description,
    url: new URL(opts.path, site.url).toString(),
    areaServed: "Worldwide",
    provider: {
      "@type": "ProfessionalService",
      name: site.name,
      email: site.email,
      telephone: site.phoneE164,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.city,
        addressCountry: site.country,
      },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: opts.name,
      itemListElement: opts.offers.map((o) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: o },
      })),
    },
  };
}

/** Standard metadata for a page, with canonical URL and Open Graph. */
export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      title: `${opts.title} | ${site.name}`,
      description: opts.description,
      url: opts.path,
      siteName: site.name,
      type: "website" as const,
      locale: "en_AE",
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${opts.title} | ${site.name}`,
      description: opts.description,
    },
  };
}
