import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  Cpu,
  HeartHandshake,
  Layers,
  LifeBuoy,
  Lightbulb,
  Megaphone,
  RefreshCw,
  Rocket,
  Search,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";

/* ------------------------------------------------------------------
   Company details — single source of truth
   ------------------------------------------------------------------ */
const email = "axlgrowtech@gmail.com";
const whatsappNumber = "971547360519";

export const site = {
  name: "AXLGROW Technologies",
  shortName: "AXLGROW",
  tagline: "Innovate • Elevate • Grow",
  description:
    "AXLGROW Technologies is a Dubai-based business solutions partner providing staff management, digital marketing and IT services to startups, SMEs and large organisations.",
  email,
  phoneDisplay: "+971 54 736 0519",
  phoneE164: `+${whatsappNumber}`,
  location: "Dubai, United Arab Emirates",
  city: "Dubai",
  country: "AE",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.axlgrow.com",
  /** Add real profile URLs here; the footer renders only what is listed. */
  socials: [] as { label: string; href: string }[],
};

export const links = {
  whatsapp: `https://wa.me/${whatsappNumber}`,
  /** Every "enquiry" / "quote" button leads to the contact form. */
  enquiry: "/contact",
  email: `mailto:${email}`,
  quote: "/contact",
  contact: "/contact",
  about: "/about",
  services: "/services",
};

export type NavItem = { label: string; href: string; hasMenu?: boolean };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: links.about },
  { label: "Services", href: links.services, hasMenu: true },
  { label: "Contact Us", href: links.contact },
];

/* ------------------------------------------------------------------
   Services
   ------------------------------------------------------------------ */
export type ServiceKind = "staff" | "marketing" | "it";

export type Service = {
  slug: string;
  kind: ServiceKind;
  title: string;
  tag: string;
  icon: LucideIcon;
  short: string;
  description: string;
  highlights: string[];
  href: string;
};

export const services: Service[] = [
  {
    slug: "staff-management",
    kind: "staff",
    title: "Staff Management",
    tag: "People",
    icon: Users,
    short:
      "Recruitment and workforce solutions that help you build reliable teams.",
    description:
      "Find, place and manage the right people for your business. From sourcing skilled professionals to outsourced teams, we provide temporary and permanent staffing at a cost that works for you.",
    highlights: [
      "Recruitment & talent acquisition",
      "Skilled workforce solutions",
      "Employee outsourcing",
      "Temporary & permanent staffing",
      "Affordable workforce solutions",
    ],
    href: "/services/staff-management",
  },
  {
    slug: "digital-marketing",
    kind: "marketing",
    title: "Digital Marketing",
    tag: "Digital",
    icon: Megaphone,
    short:
      "Strategy, creativity and performance marketing that grows your visibility.",
    description:
      "Build the digital presence your brand deserves. We combine strategy, design and performance marketing to reach the right audience and turn interest into enquiries.",
    highlights: [
      "Social media management",
      "Website development",
      "SEO & Google Ads",
      "Branding",
      "Content creation",
    ],
    href: "/services/digital-marketing",
  },
  {
    slug: "it-services",
    kind: "it",
    title: "IT Services",
    tag: "Technology",
    icon: Cpu,
    short:
      "Software, cloud and automation that simplify how your business runs.",
    description:
      "Technology that removes friction and opens new opportunities. We design, build and integrate custom software, applications, cloud infrastructure, automation and AI.",
    highlights: [
      "Custom software development",
      "Web & mobile applications",
      "IT consulting",
      "Cloud solutions",
      "Business process automation",
      "Artificial intelligence integration",
    ],
    href: "/services/it-services",
  },
];

/* ------------------------------------------------------------------
   Value proposition — framed as commitments, not claims
   ------------------------------------------------------------------ */
export type Value = { title: string; text: string; icon: LucideIcon };

export const values: Value[] = [
  {
    title: "Integrated business solutions",
    text: "Staffing, marketing and technology under one roof, so your initiatives connect instead of competing for attention.",
    icon: Layers,
  },
  {
    title: "Skilled workforce",
    text: "We focus on sourcing capable professionals who match your requirements, your culture and the pace of your business.",
    icon: UserCheck,
  },
  {
    title: "Technology-driven approach",
    text: "Modern tools, automation and data are built into how we work, helping your operations run faster and scale more easily.",
    icon: BrainCircuit,
  },
  {
    title: "Cost-conscious solutions",
    text: "Flexible engagement models shaped around your budget, with clear scopes and no unnecessary overheads.",
    icon: Wallet,
  },
  {
    title: "Customer-focused delivery",
    text: "Clear communication, a dedicated point of contact and solutions designed around your goals, not a template.",
    icon: HeartHandshake,
  },
  {
    title: "Continuous improvement",
    text: "We review, measure and refine our work so your solutions keep improving as your business grows.",
    icon: RefreshCw,
  },
];

/* ------------------------------------------------------------------
   Approach
   ------------------------------------------------------------------ */
export type Step = { title: string; text: string; icon: LucideIcon };

export const approach: Step[] = [
  {
    title: "Understand your business",
    text: "We start by listening: your goals, challenges, current setup and what success looks like for you.",
    icon: Search,
  },
  {
    title: "Identify the right solution",
    text: "We recommend the right mix of people, marketing and technology, with a clear scope, timeline and budget.",
    icon: Lightbulb,
  },
  {
    title: "Implement and deliver",
    text: "We put the plan into action and keep you informed at every milestone, adapting as needed.",
    icon: Rocket,
  },
  {
    title: "Support and grow",
    text: "After launch we stay involved, supporting, optimising and scaling the solution as your business evolves.",
    icon: LifeBuoy,
  },
];
