import {
  BarChart3,
  Compass,
  Eye,
  Globe,
  Heart,
  MousePointerClick,
  Palette,
  PenTool,
  Rocket,
  Search,
  Share2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { FaqItem } from "@/components/sections/FAQ";

export const marketingPage = {
  path: "/services/digital-marketing",
  meta: {
    title: "Digital Marketing Agency in Dubai: Social, SEO, Ads & Web",
    description:
      "Social media management, website design and development, SEO, Google Ads, branding and content creation from AXLGROW Technologies in Dubai. Grow your visibility, engagement and enquiries.",
  },

  /** The four outcomes, each mapped to the services that drive it. */
  outcomes: [
    {
      icon: Eye,
      title: "Brand visibility",
      text: "Be found by the people searching for what you offer.",
      drivers: ["SEO", "Google Ads", "Social media"],
    },
    {
      icon: Globe,
      title: "Digital presence",
      text: "A professional, consistent presence wherever customers meet you online.",
      drivers: ["Website", "Branding"],
    },
    {
      icon: Heart,
      title: "Audience engagement",
      text: "Content and conversations that build trust and keep people coming back.",
      drivers: ["Content", "Social media"],
    },
    {
      icon: TrendingUp,
      title: "Business growth",
      text: "More qualified enquiries and customers, measured against clear goals.",
      drivers: ["Ads", "Website", "SEO"],
    },
  ],

  services: [
    {
      id: "social-media",
      kind: "social",
      icon: Share2,
      title: "Social media management",
      text: "Strategy, content calendars, publishing and community management that keep your brand active, consistent and engaging.",
      tags: ["Strategy", "Content calendar", "Community", "Reporting"],
    },
    {
      id: "website",
      kind: "web",
      icon: Globe,
      title: "Website design & development",
      text: "Fast, responsive, search-friendly websites designed to present your business professionally and turn visitors into enquiries.",
      tags: ["UX & UI design", "Responsive build", "CMS", "Landing pages"],
    },
    {
      id: "seo",
      kind: "seo",
      icon: Search,
      title: "Search engine optimisation",
      text: "Technical, on-page and local SEO that helps the right customers find you on Google.",
      tags: ["Technical SEO", "Local SEO", "Keywords"],
    },
    {
      id: "paid-ads",
      kind: "ads",
      icon: MousePointerClick,
      title: "Google Ads & paid advertising",
      text: "Targeted search, display and social campaigns, built and optimised for return on your spend.",
      tags: ["Search", "Display", "Social ads"],
    },
    {
      id: "branding",
      kind: "brand",
      icon: Palette,
      title: "Branding & brand identity",
      text: "Logos, visual identity and brand guidelines that make your business recognisable and memorable.",
      tags: ["Logo", "Visual identity", "Guidelines"],
    },
    {
      id: "content",
      kind: "content",
      icon: PenTool,
      title: "Content creation",
      text: "Copywriting, graphics, short-form video and campaign assets that tell your story clearly and consistently across every channel.",
      tags: ["Copywriting", "Graphics", "Video", "Campaign assets"],
    },
  ],

  process: [
    {
      icon: Compass,
      title: "Strategy",
      text: "We define your audience, goals, channels and the metrics that matter.",
    },
    {
      icon: Sparkles,
      title: "Create",
      text: "We design and produce the brand assets, content and campaigns.",
    },
    {
      icon: Rocket,
      title: "Launch",
      text: "Campaigns, content and websites go live across the right channels.",
    },
    {
      icon: BarChart3,
      title: "Measure & optimise",
      text: "We track performance, report clearly and keep improving results.",
    },
  ],

  faqs: [
    {
      q: "Which digital marketing services do you offer?",
      a: "We offer social media management, website design and development, search engine optimisation, Google Ads and paid advertising, branding and brand identity, and content creation. You can choose one service or combine several into a single plan.",
    },
    {
      q: "Do you work with startups and small businesses?",
      a: "Yes. We work with startups, SMEs and larger organisations, and we shape the scope and budget around where your business is today.",
    },
    {
      q: "How long does SEO take to show results?",
      a: "SEO is a longer-term investment. Improvements often build over several months, depending on your website, competition and goals. We'll set realistic expectations and report progress along the way.",
    },
    {
      q: "Can you manage our social media accounts end to end?",
      a: "Yes. We can handle strategy, content creation, scheduling, publishing, community management and reporting, or support your in-house team with specific parts of the work.",
    },
    {
      q: "Do you build websites as well as market them?",
      a: "Yes. We design and develop websites and landing pages, and because we also handle SEO and advertising, everything is built to work together from day one.",
    },
    {
      q: "How do you measure campaign performance?",
      a: "We agree on clear goals and key metrics at the start, such as traffic, leads, engagement or cost per enquiry, then share regular reports with insights and next steps.",
    },
    {
      q: "What budget do I need for Google Ads?",
      a: "It depends on your industry, competition and goals. We'll recommend a starting budget based on your objectives and keep you informed about how it's being spent and what it's delivering.",
    },
  ] satisfies FaqItem[],
};

export type MarketingServiceKind =
  (typeof marketingPage.services)[number]["kind"];
