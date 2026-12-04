import {
  Award,
  Handshake,
  Lightbulb,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";

export const aboutPage = {
  path: "/about",
  meta: {
    title: "About Us",
    description:
      "AXLGROW Technologies is a Dubai-based business solutions and technology company bringing together workforce management, digital marketing and IT services under one roof.",
  },

  glance: [
    ["Headquarters", "Dubai, United Arab Emirates"],
    ["Divisions", "Staff Management, Digital Marketing, IT Services"],
    ["Who we serve", "Startups, SMEs and large organisations"],
    ["Where we work", "Open to clients across industries and markets"],
  ] as [string, string][],

  mission:
    "To empower businesses through accessible workforce solutions, digital innovation and technology-driven services.",
  vision:
    "To become a trusted business solutions partner, helping organisations grow, adapt and succeed in an evolving digital world.",

  tagline: [
    {
      word: "Innovate",
      text: "We look for better ways to solve problems, using modern tools, fresh thinking and technology that creates real value.",
    },
    {
      word: "Elevate",
      text: "We raise the standard of how our clients hire, market and operate, and we hold our own work to that same standard.",
    },
    {
      word: "Grow",
      text: "Everything we do is measured by one outcome: helping the businesses we work with grow sustainably.",
    },
  ],

  values: [
    {
      icon: ShieldCheck,
      title: "Integrity",
      text: "We're honest about what we can deliver, transparent in how we work and clear about costs.",
    },
    {
      icon: Handshake,
      title: "Partnership",
      text: "We work as an extension of your team, invested in your goals rather than simply completing tasks.",
    },
    {
      icon: Award,
      title: "Excellence",
      text: "We hold our people, processes and output to high standards, and we keep raising them.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      text: "We embrace new ideas and technology when they make a real difference for our clients.",
    },
    {
      icon: Scale,
      title: "Accountability",
      text: "We take ownership of our commitments and stand behind the results we deliver.",
    },
    {
      icon: Users,
      title: "Respect",
      text: "We treat clients, candidates and colleagues fairly, and value diverse people and perspectives.",
    },
  ],

  approach: [
    {
      title: "Listen before we recommend",
      text: "Every engagement starts with understanding your business, your goals and your constraints. Solutions come after, not before.",
    },
    {
      title: "Think in integrated solutions",
      text: "People, marketing and technology affect each other. We look at the whole picture so each part strengthens the others.",
    },
    {
      title: "Be transparent and accountable",
      text: "Clear scopes, honest timelines and regular updates. You always know what we're doing, why, and what it costs.",
    },
    {
      title: "Build for the long term",
      text: "We aim for relationships, not transactions, and for solutions that keep working as your business grows.",
    },
  ],
};
