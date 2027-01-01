export const site = {
  name: "Infragle",
  tagline: "Ideas to impact.",
  statement:
    "We turn complex ideas into purposeful digital products through thoughtful design, engineering and technology.",
  description:
    "Infragle is a digital product and development studio. We design and build websites, custom software and AI-powered solutions for businesses and growing startups in the US, UK and beyond.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@infragle.com",
  phone: "+92 342 1371744",
  phoneHref: "tel:+923421371744",
  whatsapp:
    "https://wa.me/923421371744?text=Hi%20Infragle%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  location: "Karachi, Pakistan — working with clients worldwide",
  timezone: "UTC+5",
  socials: {
    linkedin: "https://www.linkedin.com/company/infragle/",
    instagram: "https://www.instagram.com/infragle.official?lqvp=bXBjOHA4eWVmcWdu",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/#products", label: "Products" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const services = [
  {
    slug: "web-development",
    title: "Website Design & Development",
    shortTitle: "Websites",
    description:
      "Modern, responsive and performance-focused websites that communicate your brand and support business goals.",
    points: ["Marketing sites", "Landing pages", "CMS integration", "SEO ready"],
  },
  {
    slug: "web-applications",
    title: "Custom Web Application Development",
    shortTitle: "Web apps",
    description:
      "Purpose-built applications, dashboards and business systems designed around your workflows.",
    points: ["Admin dashboards", "Business systems", "Role-based access", "REST APIs"],
  },
  {
    slug: "saas-mvp",
    title: "SaaS & MVP Development",
    shortTitle: "SaaS & MVP",
    description:
      "Transform product ideas into functional, scalable digital products.",
    points: ["MVP scoping", "Multi-tenant architecture", "Subscription flows", "Launch support"],
  },
  {
    slug: "ai-automation",
    title: "AI & Workflow Automation",
    shortTitle: "AI & automation",
    description:
      "Integrate intelligent automation into business processes to reduce repetitive work and improve efficiency.",
    points: ["AI voice agents", "Workflow automation", "API integrations", "Internal tools"],
  },
  {
    slug: "mobile-apps",
    title: "Mobile App Development",
    shortTitle: "Mobile apps",
    description:
      "Build intuitive mobile experiences for modern businesses and digital products.",
    points: ["iOS & Android", "React Native", "Push notifications", "Store release"],
  },
  {
    slug: "data-cloud",
    title: "Data & Cloud Engineering",
    shortTitle: "Data & cloud",
    description:
      "Scalable data pipelines, modern cloud warehouses, and resilient infrastructure built for uptime.",
    points: ["ETL/ELT Pipelines", "Snowflake & Fabric", "AWS & Azure", "Cloud Architecture"],
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "We understand your business, audience, requirements and challenges before proposing anything.",
  },
  {
    step: "02",
    title: "Define",
    description:
      "We establish the scope, functionality and technical direction, with a fixed price agreed up front.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "We create intuitive interfaces and user experiences that keep the product easy to use.",
  },
  {
    step: "04",
    title: "Develop",
    description:
      "We build, integrate and test the solution in weekly demo checkpoints so you always see progress.",
  },
  {
    step: "05",
    title: "Launch",
    description:
      "We deploy, hand over the product and support you with updates and fixes after launch.",
  },
] as const;

export const processNote =
  "Fixed price agreed before we start. Demo checkpoints every week — you always see progress.";

export const differentiators = [
  {
    title: "Business-first thinking",
    text: "We understand the problem before choosing the technology.",
  },
  {
    title: "Thoughtful engineering",
    text: "We focus on maintainable architecture, functionality and quality.",
  },
  {
    title: "Transparent collaboration",
    text: "Clear communication, defined milestones and direct collaboration.",
  },
  {
    title: "Long-term perspective",
    text: "We build with scalability, maintainability and future improvements in mind.",
  },
] as const;

export const techCategories = [
  {
    title: "Frontend",
    items: [
      { name: "React", logo: "/tech/react-original.svg" },
      { name: "Next.js", logo: "/tech/nextjs-original.svg" },
      { name: "JavaScript", logo: "/tech/javascript-original.svg" },
      { name: "HTML5", logo: "/tech/html5-original.svg" },
      { name: "CSS3", logo: "/tech/css3-original.svg" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", logo: "/tech/nodejs-original.svg" },
      { name: "Express.js", logo: "/tech/express-original.svg" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "MongoDB", logo: "/tech/mongodb-original.svg" },
      { name: "MySQL", logo: "/tech/mysql-original.svg" },
      { name: "Firebase", logo: "/tech/firebase-plain.svg" },
    ],
  },
  {
    title: "Tools & Integrations",
    items: [
      { name: "Git", logo: "/tech/git-original.svg" },
      { name: "GitHub", logo: "/tech/github-original.svg" },
      { name: "Vercel", logo: "/tech/vercel-original.svg" },
      { name: "REST APIs", icon: "rest" as const },
    ],
  },
  {
    title: "AI",
    items: [{ name: "AI integrations", icon: "ai" as const }],
  },
] as const;

export const stats = [
  { value: "100%", label: "Code & IP ownership" },
  { value: "2+", label: "Proprietary products" },
  { value: "99.9%", label: "Uptime-first architecture" },
  { value: "24h", label: "Dedicated response SLA" },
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
