import {
  Boxes,
  Database,
  Globe,
  LayoutDashboard,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const serviceIcons: Record<string, LucideIcon> = {
  "web-development": Globe,
  "web-applications": LayoutDashboard,
  "saas-mvp": Boxes,
  "ai-automation": Workflow,
  "mobile-apps": Smartphone,
  "data-cloud": Database,
};

export type ServiceProcessStep = {
  step: string;
  title: string;
  text: string;
};

export type ServiceDetail = {
  lead: string;
  bestFor: string;
  includes: string[];
  problems: string[];
  deliverables: string[];
  technologies: string[];
  process: ServiceProcessStep[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "web-development": {
    lead: "Your website is often the first impression of your business. We design and build fast, modern sites that tell your story clearly and turn visitors into customers.",
    bestFor:
      "Companies, studios and professional firms that need a website which looks credible, loads fast and ranks well.",
    includes: [
      "Custom design matched to your brand",
      "Responsive layouts for mobile, tablet and desktop",
      "Clear page structure and copy guidance",
      "Contact forms and lead capture",
      "On-page SEO, meta tags and sitemap",
      "Analytics and deployment setup",
    ],
    problems: [
      "An outdated site that does not reflect the quality of your work.",
      "Slow pages that lose visitors before they read your offer.",
      "A site that is hard to update or is missing from search results.",
    ],
    deliverables: [
      "Design files and responsive page layouts",
      "Production-ready Next.js website",
      "Contact form connected to your inbox or database",
      "SEO metadata, sitemap and robots.txt",
      "Deployment and a short handover guide",
    ],
    technologies: ["Next.js", "React", "JavaScript", "HTML", "CSS", "Vercel"],
    process: [
      { step: "01", title: "Discover", text: "We clarify your goals, audience and the pages you need." },
      { step: "02", title: "Structure", text: "We map the page flow and define the content structure." },
      { step: "03", title: "Design", text: "We design a clean, on-brand layout for key screens." },
      { step: "04", title: "Build", text: "We develop the site, connect forms and test on real devices." },
      { step: "05", title: "Launch", text: "We deploy, check performance and hand over the site." },
    ],
  },
  "web-applications": {
    lead: "Off-the-shelf tools rarely fit the way your business really works. We build custom web apps, dashboards and internal tools around your exact workflow.",
    bestFor:
      "Startups and growing businesses that need software built for their own process, data and team roles.",
    includes: [
      "Product planning and architecture",
      "Secure login and role-based access",
      "Admin and user dashboards",
      "REST APIs and database design",
      "Reports, filters and export options",
      "Deployment, monitoring and handover",
    ],
    problems: [
      "Spreadsheets and manual steps that slow your team down.",
      "Generic tools that force you to change how you work.",
      "No single view of your customers, orders or records.",
    ],
    deliverables: [
      "Technical scope and data model",
      "Custom web application with user and admin roles",
      "Documented REST API",
      "Database setup and backups",
      "Deployment and monitoring configuration",
      "Handover session for your team",
    ],
    technologies: ["Next.js", "React", "Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs"],
    process: [
      { step: "01", title: "Discover", text: "We map your workflow, users and current pain points." },
      { step: "02", title: "Define", text: "We agree on scope, features and technical direction." },
      { step: "03", title: "Design", text: "We design the key screens and user flows." },
      { step: "04", title: "Develop", text: "We build in short cycles with a demo every week." },
      { step: "05", title: "Launch", text: "We deploy, test with your team and hand over." },
    ],
  },
  "saas-mvp": {
    lead: "You have a product idea and need a working version in front of real users. We help you scope a focused MVP and build it on a foundation that can grow.",
    bestFor:
      "Founders and teams that want to validate a product idea without building every feature at once.",
    includes: [
      "MVP scope and feature prioritisation",
      "Multi-tenant architecture",
      "Authentication and subscription-ready structure",
      "Core product features for launch",
      "Admin view for users and activity",
      "Analytics and launch support",
    ],
    problems: [
      "Not knowing which features are essential for a first release.",
      "Paying for a large build before the idea is validated.",
      "An early codebase that is hard to extend later.",
    ],
    deliverables: [
      "MVP scope document and roadmap",
      "Working web product with user accounts",
      "Billing-ready subscription structure",
      "Admin dashboard",
      "Deployment pipeline",
      "Post-launch improvement plan",
    ],
    technologies: ["Next.js", "React", "Node.js", "Express.js", "MongoDB", "MySQL", "Firebase", "Vercel"],
    process: [
      { step: "01", title: "Discover", text: "We understand the problem, users and business model." },
      { step: "02", title: "Define", text: "We cut the idea down to a focused, usable MVP." },
      { step: "03", title: "Design", text: "We design the core experience and onboarding." },
      { step: "04", title: "Develop", text: "We build, test and demo every week." },
      { step: "05", title: "Launch", text: "We deploy to real users and plan the next steps." },
    ],
  },
  "ai-automation": {
    lead: "AI is useful when it fits a real process. We look for repetitive work in your business and build practical automation around it.",
    bestFor:
      "Businesses that want to reduce repetitive tasks, speed up responses or connect AI with their existing tools.",
    includes: [
      "Workflow review and automation opportunities",
      "AI voice agent setup for calls and follow-ups",
      "AI assistants connected to your data",
      "Third-party API integrations",
      "Alerting and fallback flows",
      "Documentation and team handover",
    ],
    problems: [
      "Staff spending hours on repetitive calls, messages or data entry.",
      "Leads waiting too long for a first response.",
      "Tools that do not share data with each other.",
    ],
    deliverables: [
      "Automation map with clear triggers and outcomes",
      "AI voice or chat workflow setup",
      "API connections to your existing tools",
      "Monitoring and failure alerts",
      "Testing with real scenarios",
      "Handover documentation",
    ],
    technologies: ["Node.js", "REST APIs", "AI integrations", "MongoDB", "Firebase"],
    process: [
      { step: "01", title: "Discover", text: "We find the task that takes the most time or causes delays." },
      { step: "02", title: "Define", text: "We design the workflow and choose the right AI approach." },
      { step: "03", title: "Prototype", text: "We test the core automation on real examples." },
      { step: "04", title: "Build", text: "We integrate it with your tools and add safeguards." },
      { step: "05", title: "Launch", text: "We deploy, monitor and refine the workflow." },
    ],
  },
  "mobile-apps": {
    lead: "Reach your customers where they already are. We build mobile apps that feel native, stay fast, and ship to both app stores from one codebase.",
    bestFor:
      "Businesses that want an iOS and Android app without paying for two separate builds.",
    includes: [
      "UI design for iOS and Android",
      "Cross-platform build from one codebase",
      "Push notifications and deep links",
      "Backend APIs and data sync",
      "Testing on real devices",
      "App Store and Play Store release",
    ],
    problems: [
      "A web product that is hard to use on a phone.",
      "Customers who need reminders or updates in their pocket.",
      "Two separate native builds that cost more to maintain.",
    ],
    deliverables: [
      "Mobile UI screens and flow",
      "Cross-platform React Native app",
      "Backend API and authentication",
      "Push notification setup",
      "Store listing assets and release support",
      "Post-launch maintenance plan",
    ],
    technologies: ["React Native", "JavaScript", "REST APIs", "Firebase", "Node.js"],
    process: [
      { step: "01", title: "Discover", text: "We define the mobile user journey and must-have features." },
      { step: "02", title: "Define", text: "We choose the app structure, API and release plan." },
      { step: "03", title: "Design", text: "We design clear, thumb-friendly screens." },
      { step: "04", title: "Develop", text: "We build and test on real iOS and Android devices." },
      { step: "05", title: "Launch", text: "We submit to both stores and support the release." },
    ],
  },
  "data-cloud": {
    lead: "Reliable data pipelines and cloud architecture turn fragmented records into real-time operational clarity. We design scalable data systems built for 99.9% uptime.",
    bestFor:
      "Organizations modernizing legacy reporting, unifying multi-source data, or scaling cloud workloads securely.",
    includes: [
      "Automated ETL/ELT data ingestion pipelines",
      "Modern cloud data warehousing (PostgreSQL, Snowflake, Microsoft Fabric)",
      "AWS & Azure cloud architecture and containerization",
      "Data governance, monitoring, and schema validation",
      "CI/CD automation and infrastructure as code",
      "Performance tuning and cloud cost optimization",
    ],
    problems: [
      "Slow, brittle manual exports and overnight scripts that break.",
      "Disconnected data silos across CRM, ERP, and product databases.",
      "Cloud infrastructure that is over-provisioned or difficult to scale.",
    ],
    deliverables: [
      "Data architecture and cloud topology blueprint",
      "Automated incremental ETL/ELT pipelines",
      "Governed analytics warehouse and semantic models",
      "Containerized cloud deployment with monitoring",
      "Runbooks and handover documentation",
    ],
    technologies: ["PostgreSQL", "Snowflake", "Microsoft Fabric", "Python", "AWS", "Azure", "Docker"],
    process: [
      { step: "01", title: "Audit", text: "We map existing data sources, bottlenecks, and SLAs." },
      { step: "02", title: "Architect", text: "We design the warehouse schema and cloud topology." },
      { step: "03", title: "Build", text: "We implement incremental pipelines and IaC deployments." },
      { step: "04", title: "Validate", text: "We run data-quality checks, load tests, and failover drills." },
      { step: "05", title: "Operate", text: "We deploy observability alerts and hand over runbooks." },
    ],
  },
};
