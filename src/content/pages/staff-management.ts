import {
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarClock,
  ClipboardList,
  ConciergeBell,
  Factory,
  HardHat,
  Handshake,
  Laptop,
  ListChecks,
  MessagesSquare,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Stethoscope,
  Truck,
  UserPlus,
  UserSearch,
  UtensilsCrossed,
  Wallet,
  Wrench,
} from "lucide-react";
import type { FaqItem } from "@/components/sections/FAQ";

export const staffPage = {
  path: "/services/staff-management",
  meta: {
    title: "Staff Management & Workforce Solutions in Dubai",
    description:
      "Recruitment, skilled workforce supply, employee outsourcing and temporary or permanent staffing from AXLGROW Technologies in Dubai. Flexible, affordable workforce solutions for every industry.",
  },

  services: [
    {
      id: "recruitment",
      icon: UserSearch,
      title: "Recruitment & talent acquisition",
      text: "We find, screen and present candidates who match your role, your culture and your budget, so your hiring managers only meet people worth meeting.",
      includes: [
        "Role and requirement briefing",
        "Targeted candidate sourcing",
        "Screening and skills assessment",
        "Shortlists and interview coordination",
      ],
    },
    {
      id: "skilled-workforce",
      icon: Wrench,
      title: "Skilled workforce supply",
      text: "Access trade, technical and operational professionals for your projects and day-to-day operations, sourced to the skill levels you specify.",
      includes: [
        "Technical and trade roles",
        "Operational and support staff",
        "Single hires or full teams",
        "Skills matched to your specification",
      ],
    },
    {
      id: "outsourcing",
      icon: Building2,
      title: "Employee outsourcing",
      text: "Hand over the administration of a team or function to us. You keep control of the work; we handle the employment admin so your team can focus on the business.",
      includes: [
        "Employment administration handled for you",
        "A single point of contact for your team",
        "Scale headcount up or down as needed",
        "Clear, predictable cost structure",
      ],
    },
    {
      id: "temporary",
      icon: CalendarClock,
      title: "Temporary staffing",
      text: "Cover seasonal peaks, short-term projects, events or absences with reliable people who can get started quickly and step away when the work is done.",
      includes: [
        "Short-term and project-based roles",
        "Seasonal and peak-period cover",
        "Event and campaign staffing",
        "Flexible start and end dates",
      ],
    },
    {
      id: "permanent",
      icon: BadgeCheck,
      title: "Permanent staffing",
      text: "Build a stable core team. We help you hire long-term employees who fit your organisation and are ready to grow with it.",
      includes: [
        "Full-time and part-time positions",
        "Entry-level to experienced hires",
        "Culture and values alignment",
        "Support through offer and onboarding",
      ],
    },
  ],

  models: [
    {
      name: "Temporary staffing",
      icon: CalendarClock,
      rows: [
        ["Best for", "Seasonal peaks, short projects, events and cover"],
        ["Typical duration", "Days to months"],
        ["Employment admin", "Typically handled by AXLGROW"],
        ["Flexibility", "Start and stop as demand changes"],
      ],
    },
    {
      name: "Employee outsourcing",
      icon: Handshake,
      rows: [
        ["Best for", "Ongoing teams or functions you'd rather not administer"],
        ["Typical duration", "Medium to long term"],
        ["Employment admin", "Handled by AXLGROW"],
        ["Flexibility", "Scale the team up or down over time"],
      ],
    },
    {
      name: "Permanent staffing",
      icon: UserPlus,
      rows: [
        ["Best for", "Core, long-term roles in your organisation"],
        ["Typical duration", "Ongoing employment"],
        ["Employment admin", "Your company, as the employer"],
        ["Flexibility", "Long-term stability and continuity"],
      ],
    },
  ],

  pillars: [
    {
      icon: Wallet,
      title: "Affordability",
      text: "Workforce solutions shaped around your budget, with transparent pricing and no unnecessary overheads.",
    },
    {
      icon: SlidersHorizontal,
      title: "Flexibility",
      text: "Temporary, permanent or outsourced, for one role or a full team. Adjust as your needs change.",
    },
    {
      icon: ShieldCheck,
      title: "Quality",
      text: "Structured screening and assessment so the people we put forward are capable, reliable and right for the job.",
    },
    {
      icon: MessagesSquare,
      title: "Understanding",
      text: "We take time to learn your operations, culture and expectations before we start searching.",
    },
  ],

  process: [
    {
      icon: ClipboardList,
      title: "Requirement briefing",
      text: "We learn about the roles, skills, timelines and working environment.",
    },
    {
      icon: Search,
      title: "Sourcing",
      text: "We search for suitable candidates through relevant channels and networks.",
    },
    {
      icon: ListChecks,
      title: "Screening & assessment",
      text: "Candidates are evaluated against your criteria before you see them.",
    },
    {
      icon: MessagesSquare,
      title: "Shortlist & interviews",
      text: "You meet a focused shortlist; we coordinate interviews and feedback.",
    },
    {
      icon: Handshake,
      title: "Onboarding & follow-up",
      text: "We support the start and check in to make sure the placement works.",
    },
  ],

  industries: [
    { icon: HardHat, name: "Construction & contracting" },
    { icon: ConciergeBell, name: "Hospitality & tourism" },
    { icon: ShoppingBag, name: "Retail & e-commerce" },
    { icon: Truck, name: "Logistics & warehousing" },
    { icon: Building2, name: "Facilities management" },
    { icon: UtensilsCrossed, name: "Food & beverage" },
    { icon: Stethoscope, name: "Healthcare support" },
    { icon: Factory, name: "Manufacturing" },
    { icon: Briefcase, name: "Corporate & administration" },
    { icon: Laptop, name: "Technology & IT" },
  ],

  faqs: [
    {
      q: "What types of staffing solutions do you provide?",
      a: "We provide recruitment and talent acquisition, skilled workforce supply, employee outsourcing, temporary staffing and permanent staffing. We can support a single hire or an entire team.",
    },
    {
      q: "Which industries do you recruit for?",
      a: "We work with businesses across industries, including construction, hospitality, retail, logistics, facilities management, healthcare support, corporate services and technology. If your industry isn't listed, talk to us about your requirements.",
    },
    {
      q: "How do you make sure candidates suit our business?",
      a: "Every engagement starts with a requirement briefing covering skills, experience, culture and working conditions. Candidates are screened and assessed against those criteria before they reach your shortlist, and you make the final decision.",
    },
    {
      q: "How quickly can you provide staff?",
      a: "It depends on the role, the number of people and how specialised the skills are. After the briefing we'll give you a realistic timeline and keep you updated throughout.",
    },
    {
      q: "Can we scale the team up or down?",
      a: "Yes. Temporary staffing and employee outsourcing are designed for flexibility, so you can adjust headcount as demand changes.",
    },
    {
      q: "How is pricing structured?",
      a: "Pricing depends on the engagement model, the roles, the number of people and the duration. Once we understand your requirements we'll give you a clear, transparent quote.",
    },
    {
      q: "Do you work with startups and small businesses?",
      a: "Absolutely. We support startups, SMEs and large organisations, and we scale our approach to your size and budget.",
    },
  ] satisfies FaqItem[],
};
