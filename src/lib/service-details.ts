import {
  CloudCog,
  Globe,
  LayoutDashboard,
  PenTool,
  ShoppingBag,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export const serviceIcons: Record<string, LucideIcon> = {
  "web-development": Globe,
  "web-apps": LayoutDashboard,
  "mobile-apps": Smartphone,
  "ui-ux": PenTool,
  ecommerce: ShoppingBag,
  "cloud-devops": CloudCog,
};

export const serviceAccents = [
  "from-indigo-500/25 to-indigo-500/0 text-indigo-300",
  "from-violet-500/25 to-violet-500/0 text-violet-300",
  "from-cyan-500/25 to-cyan-500/0 text-cyan-300",
  "from-fuchsia-500/25 to-fuchsia-500/0 text-fuchsia-300",
  "from-amber-500/25 to-amber-500/0 text-amber-300",
  "from-emerald-500/25 to-emerald-500/0 text-emerald-300",
];

export type ServiceExtra = {
  lead: string;
  bestFor: string;
  deliverables: string[];
};

export const serviceDetails: Record<string, ServiceExtra> = {
  "web-development": {
    lead: "Your website is often the first impression of your business. We design and build fast, modern sites that tell your story clearly and turn visitors into customers.",
    bestFor:
      "Companies, studios and personal brands that need a site which looks great and ranks well.",
    deliverables: [
      "Custom design that matches your brand",
      "Responsive layouts for mobile, tablet and desktop",
      "Fast loading pages and clean code",
      "On-page SEO, meta tags and sitemap",
      "Contact forms and lead capture",
      "Analytics and deployment setup",
    ],
  },
  "web-apps": {
    lead: "Off-the-shelf tools rarely fit the way your business really works. We build custom web apps, dashboards and internal tools around your exact workflow.",
    bestFor:
      "Startups and growing businesses that need software built for their own process.",
    deliverables: [
      "Product planning and architecture",
      "Secure login and role-based access",
      "Admin and user dashboards",
      "REST APIs and database design",
      "Reports, filters and export options",
      "Deployment, monitoring and handover",
    ],
  },
  "mobile-apps": {
    lead: "Reach your customers where they already are. We build mobile apps that feel native, stay fast, and ship to both app stores from one codebase.",
    bestFor:
      "Businesses that want an iOS and Android app without paying for two separate builds.",
    deliverables: [
      "UI design for iOS and Android",
      "Cross-platform build from one codebase",
      "Push notifications and deep links",
      "Backend APIs and data sync",
      "Testing on real devices",
      "App Store and Play Store release",
    ],
  },
  "ui-ux": {
    lead: "Good design makes software easier to use and easier to sell. We turn rough ideas into clear, beautiful interfaces people enjoy using.",
    bestFor:
      "Products that need a clean, modern interface or a full design system.",
    deliverables: [
      "User research and user flows",
      "Wireframes and clickable prototypes",
      "Polished UI screens for every page",
      "Reusable design system",
      "Brand colors, type and icons",
      "Developer-ready handoff files",
    ],
  },
  ecommerce: {
    lead: "An online store should be simple to shop and simple to run. We build storefronts that load fast, look great, and make checkout effortless.",
    bestFor:
      "Brands and retailers ready to sell online or improve an existing store.",
    deliverables: [
      "Custom storefront design",
      "Product catalog and categories",
      "Secure payment gateway setup",
      "Shipping and order management",
      "Cart and checkout optimization",
      "Analytics and tracking",
    ],
  },
  "cloud-devops": {
    lead: "A product is only as good as the backend behind it. We build reliable backends, connect the services you use, and keep everything running smoothly.",
    bestFor:
      "Teams that need a dependable backend, integrations, or ongoing support.",
    deliverables: [
      "Backend and database architecture",
      "API development and integrations",
      "Cloud deployment and hosting",
      "Domain, SSL and email setup",
      "Monitoring, backups and security",
      "Care plan with ongoing updates",
    ],
  },
};
