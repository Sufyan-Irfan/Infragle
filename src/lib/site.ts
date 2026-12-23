export const site = {
  name: "Infragle",
  tagline: "We build software that moves business forward.",
  description:
    "Infragle is a full-stack product studio. We design and build websites, web apps and mobile apps for startups and growing businesses.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@infragle.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+92 300 0000000",
  whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || "923000000000",
  location: "Karachi, Pakistan — working worldwide",
  socials: {
    linkedin: "https://linkedin.com/company/infragle",
    github: "https://github.com/infragle",
    x: "https://x.com/infragle",
    instagram: "https://instagram.com/infragle",
  },
} as const;

export const services = [
  {
    slug: "web-development",
    title: "Website Development",
    description:
      "Fast, beautiful marketing sites, landing pages and portfolios. Built to rank on Google and turn visitors into customers.",
    points: ["Marketing sites", "Landing pages", "CMS integration", "SEO ready"],
  },
  {
    slug: "web-apps",
    title: "Web App Development",
    description:
      "Custom SaaS products, dashboards and internal tools. Clean architecture, secure auth and smooth real-time experiences.",
    points: ["SaaS platforms", "Admin dashboards", "REST & realtime APIs", "Role-based auth"],
  },
  {
    slug: "mobile-apps",
    title: "Mobile App Development",
    description:
      "Native-feel iOS and Android apps from one codebase. We handle design, build, testing and store release.",
    points: ["iOS & Android", "React Native", "Push notifications", "Store launch"],
  },
  {
    slug: "ui-ux",
    title: "UI/UX Design",
    description:
      "Interfaces that feel simple and look sharp. Research, wireframes, prototypes and a reusable design system.",
    points: ["Product design", "Wireframes & prototypes", "Design systems", "Brand identity"],
  },
  {
    slug: "ecommerce",
    title: "E-Commerce Solutions",
    description:
      "Online stores that load fast and sell well. Product catalogs, payments, shipping and analytics in one flow.",
    points: ["Custom storefronts", "Payment gateways", "Inventory & orders", "Conversion optimization"],
  },
  {
    slug: "cloud-devops",
    title: "Cloud, APIs & Support",
    description:
      "Backends, integrations and infrastructure that stay up. We deploy, monitor, secure and improve your product.",
    points: ["Backend & databases", "Third-party integrations", "Cloud deployment", "Maintenance & support"],
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "We listen. Goals, users, competitors and scope get clear before any code is written.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Wireframes become polished, clickable designs. You approve the look and feel early.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "We ship in short sprints with weekly demos. Clean code, tests and clear communication.",
  },
  {
    step: "04",
    title: "Launch & Grow",
    description:
      "We deploy, monitor and optimize after launch. Your product keeps getting better.",
  },
] as const;

export const processNote =
  "Fixed price agreed before we start. Demo checkpoints every week — you always see progress.";

export const techCategories = [
  {
    title: "Languages & Frameworks",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Tailwind CSS",
      "React Native",
      "Flutter",
      "Python",
      "Express.js",
      "Vue.js",
    ],
  },
  {
    title: "Backend & Data",
    items: [
      "PostgreSQL",
      "Supabase",
      "MongoDB",
      "Redis",
      "Prisma",
      "GraphQL",
      "Firebase",
      "REST APIs",
      "Stripe",
      "Shopify",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS",
      "Vercel",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Nginx",
      "Cloudflare",
      "Linux",
      "Terraform",
      "Sentry",
    ],
  },
  {
    title: "Design & Tools",
    items: [
      "Figma",
      "Framer",
      "WordPress",
      "Jest",
      "Playwright",
      "Postman",
      "Linear",
      "Notion",
      "Git",
      "Storybook",
    ],
  },
] as const;

export const stats = [
  { value: "4", label: "Products built" },
  { value: "Fixed", label: "Price before start" },
  { value: "1 day", label: "Reply time" },
  { value: "UTC+5", label: "Pakistan time zone" },
] as const;

export const pricing = [
  {
    name: "Landing page",
    price: "$300",
    suffix: "",
    note: "One focused page to launch or test an idea.",
  },
  {
    name: "Business website",
    price: "$600",
    suffix: "",
    note: "A complete site for your company and services.",
  },
  {
    name: "AI voice agent",
    price: "$1,000",
    suffix: "",
    note: "Automated calls with updates and alerts.",
  },
  {
    name: "Custom web app, dashboard or booking system",
    price: "$1,500",
    suffix: "",
    note: "Software built around the way your business works.",
  },
  {
    name: "Care plan (maintenance & support)",
    price: "$99",
    suffix: "/month",
    note: "Monthly updates, fixes and small changes after launch.",
  },
] as const;

export const pricingNote = "Final fixed quote after a free 30-minute call.";

export const faqs = [
  {
    q: "How much does a project cost?",
    a: "Fixed quote after a free 30-minute call. Starting prices above.",
  },
  {
    q: "How do payments work?",
    a: "50% to start, 50% on delivery, via Payoneer or bank transfer. On Upwork/Fiverr, platform escrow.",
  },
  {
    q: "What time zone do you work in?",
    a: "Pakistan (UTC+5), with overlap for UK/EU mornings and US evenings. Replies within one business day.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes, on request, before you share anything sensitive.",
  },
  {
    q: "What if I need changes after launch?",
    a: "The care plan covers updates, fixes and small changes monthly.",
  },
] as const;
