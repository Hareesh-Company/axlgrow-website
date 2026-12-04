import {
  AppWindow,
  Bot,
  Cloud,
  CodeXml,
  Compass,
  Gauge,
  GitBranch,
  Layers,
  LifeBuoy,
  Lightbulb,
  Lock,
  PenTool,
  Rocket,
  ScanSearch,
  Smartphone,
  TestTube,
  TrendingUp,
  Workflow,
  Eye,
} from "lucide-react";
import type { FaqItem } from "@/components/sections/FAQ";

export const itPage = {
  path: "/services/it-services",
  meta: {
    title: "IT Services in Dubai: Software, Apps, Cloud, Automation & AI",
    description:
      "Custom software, web and mobile applications, IT consulting, cloud solutions, business process automation and AI integration from AXLGROW Technologies in Dubai.",
  },

  outcomes: [
    {
      icon: TrendingUp,
      title: "Digital transformation",
      text: "Replace manual, paper-based and disconnected processes with modern digital systems.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      text: "Use new technology, including AI, to create better products and customer experiences.",
    },
    {
      icon: Gauge,
      title: "Operational efficiency",
      text: "Automate repetitive work and connect your tools so your team can focus on what matters.",
    },
    {
      icon: Layers,
      title: "Scalable technology",
      text: "Architecture that grows with your business without costly rebuilds.",
    },
  ],

  services: [
    {
      id: "custom-software",
      icon: CodeXml,
      title: "Custom software development",
      summary:
        "Software designed around the way your business actually works, instead of forcing your processes into off-the-shelf tools.",
      useCases: [
        "Internal management systems",
        "CRM and ERP-style platforms",
        "Booking and scheduling systems",
        "Inventory and operations tools",
      ],
      includes: [
        "Requirements and solution design",
        "UX and interface design",
        "Development and quality assurance",
        "Deployment and documentation",
      ],
    },
    {
      id: "web-applications",
      icon: AppWindow,
      title: "Web application development",
      summary:
        "Secure, fast and scalable web applications and portals that work on any device, directly in the browser.",
      useCases: [
        "Customer and partner portals",
        "SaaS products",
        "Dashboards and reporting tools",
        "E-commerce platforms",
      ],
      includes: [
        "Responsive, accessible front ends",
        "Robust back ends and APIs",
        "User accounts and permissions",
        "Performance and security hardening",
      ],
    },
    {
      id: "mobile-applications",
      icon: Smartphone,
      title: "Mobile applications",
      summary:
        "iOS and Android apps that give your customers and staff a fast, reliable experience on the devices they use every day.",
      useCases: [
        "Customer-facing apps",
        "Field and staff apps",
        "Booking and ordering apps",
        "Companion apps for existing platforms",
      ],
      includes: [
        "Cross-platform or native development",
        "App design and prototyping",
        "Integration with your systems",
        "App store release support",
      ],
    },
    {
      id: "it-consulting",
      icon: Compass,
      title: "IT consulting",
      summary:
        "Independent advice to help you make confident technology decisions and plan your digital transformation.",
      useCases: [
        "Technology strategy and roadmaps",
        "System and infrastructure reviews",
        "Software and vendor selection",
        "Digital transformation planning",
      ],
      includes: [
        "Current-state assessment",
        "Practical recommendations",
        "Prioritised roadmap",
        "Ongoing advisory support",
      ],
    },
    {
      id: "cloud-solutions",
      icon: Cloud,
      title: "Cloud solutions",
      summary:
        "Move to the cloud, or make better use of it, with infrastructure that is secure, reliable and cost-effective.",
      useCases: [
        "Cloud migration",
        "Hosting and infrastructure setup",
        "Backup and disaster recovery",
        "Cloud cost optimisation",
      ],
      includes: [
        "Cloud architecture design",
        "Migration planning and execution",
        "Monitoring and maintenance",
        "Security and access controls",
      ],
    },
    {
      id: "process-automation",
      icon: Workflow,
      title: "Business process automation",
      summary:
        "Eliminate repetitive manual tasks by automating workflows and connecting the tools your team already uses.",
      useCases: [
        "Workflow and approval automation",
        "System integrations and APIs",
        "Automated reporting",
        "Document and data processing",
      ],
      includes: [
        "Process mapping",
        "Automation design and build",
        "Integration with existing tools",
        "Training and handover",
      ],
    },
    {
      id: "ai-integration",
      icon: Bot,
      title: "Artificial intelligence integration",
      summary:
        "Practical AI that solves real business problems, built into your products, websites and internal workflows.",
      useCases: [
        "AI chatbots and assistants",
        "Document understanding and data extraction",
        "Smart search and knowledge tools",
        "Predictive insights from your data",
      ],
      includes: [
        "Use-case discovery",
        "Model selection and integration",
        "Data privacy considerations",
        "Testing, monitoring and refinement",
      ],
    },
  ],

  lifecycle: [
    {
      icon: ScanSearch,
      title: "Discover",
      text: "Understand goals, users, constraints and existing systems.",
    },
    {
      icon: PenTool,
      title: "Design",
      text: "Plan the architecture, user experience and delivery roadmap.",
    },
    {
      icon: GitBranch,
      title: "Build",
      text: "Develop in short iterations with regular demos.",
    },
    {
      icon: TestTube,
      title: "Test",
      text: "Check functionality, performance and security.",
    },
    {
      icon: Rocket,
      title: "Deploy",
      text: "Launch smoothly, with monitoring in place.",
    },
    {
      icon: LifeBuoy,
      title: "Support",
      text: "Maintain, improve and scale the solution.",
    },
  ],

  principles: [
    {
      icon: Lock,
      title: "Security by design",
      text: "Access control, data protection and secure coding are considered from the first line of code.",
    },
    {
      icon: Layers,
      title: "Built to scale",
      text: "Architecture planned for growth in users, data and features.",
    },
    {
      icon: CodeXml,
      title: "Clean, maintainable code",
      text: "Well-structured, documented code that is easy to extend and support.",
    },
    {
      icon: Eye,
      title: "Transparent delivery",
      text: "Regular updates and demos, so you always know where your project stands.",
    },
  ],

  faqs: [
    {
      q: "What kinds of software do you build?",
      a: "We build custom business software, web applications, customer portals, mobile apps for iOS and Android, automation workflows and AI-powered tools, tailored to your requirements.",
    },
    {
      q: "Can you work with our existing systems?",
      a: "Yes. We can integrate new solutions with the tools you already use, modernise legacy systems or extend existing platforms, depending on what makes the most sense for your business.",
    },
    {
      q: "How do you estimate cost and timelines?",
      a: "We start with a discovery conversation to understand your goals and requirements, then provide a defined scope with a cost estimate and timeline. Larger projects can be delivered in phases.",
    },
    {
      q: "Do you build apps for both iOS and Android?",
      a: "Yes. Depending on your needs we can build cross-platform apps that run on both from a single codebase, or native apps for each platform.",
    },
    {
      q: "How can AI help my business?",
      a: "Common uses include customer service assistants, extracting data from documents, smarter search across company knowledge and insights from business data. We focus on practical use cases with a clear benefit.",
    },
    {
      q: "Can you help us move to the cloud?",
      a: "Yes. We can assess your current setup, recommend the right cloud approach, plan and carry out the migration, and help you manage and optimise it afterwards.",
    },
    {
      q: "Do you provide support after launch?",
      a: "Yes. We offer ongoing support and maintenance, including updates, monitoring, improvements and help as your needs grow.",
    },
    {
      q: "How do you keep our data secure?",
      a: "Security is part of our design and development process, covering access control, data protection and secure coding practices. Specific security requirements are agreed with you for each project.",
    },
  ] satisfies FaqItem[],
};
