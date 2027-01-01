import type { Project } from "@/lib/db";

export type ProjectHighlight = {
  title: string;
  text: string;
};

export type ProjectDetail = {
  category: string;
  type: string;
  blurb: string;
  tagline: string;
  role: string;
  overview: string[];
  highlights: ProjectHighlight[];
  features: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  outcome: string;
};

const details: Record<string, ProjectDetail> = {
  finventory: {
    category: "Business Management Software",
    type: "Proprietary product",
    blurb:
      "A multi-company accounting and financial management platform designed to organize business transactions, accounting workflows and financial records.",
    tagline: "Multi-company accounting software with vouchers, ledgers and reports.",
    role: "Full-stack development",
    overview: [
      "Finventory is a multi-company accounting platform built for businesses that need one organized view of their financial records. It handles the full bookkeeping flow: vouchers, ledgers, cash and bank accounts, and financial reports.",
      "Role-based access keeps data separated across companies and teams, and import/export makes it practical to move records in and out. The product is deployed and in active use.",
    ],
    highlights: [
      {
        title: "Multi-company architecture",
        text: "Separate company records with a shared login and a clear overview of each business.",
      },
      {
        title: "Authentication & role management",
        text: "Each user gets the right level of access to company data and accounting actions.",
      },
      {
        title: "Financial transactions",
        text: "Record vouchers and keep every cash, bank and ledger account up to date.",
      },
      {
        title: "Accounting workflows",
        text: "Structured flows for daily entries, ledgers and account balances.",
      },
      {
        title: "Data management & reporting",
        text: "Financial reports, import and export, and a dashboard with a company overview.",
      },
    ],
    features: [
      "Multi-company support",
      "Vouchers and ledgers",
      "Cash and bank management",
      "Financial reports",
      "Role-based access control",
      "Import and export",
      "Dashboard with company overview",
    ],
    stack: ["Node.js", "Express.js", "MySQL", "JavaScript", "Bootstrap"],
    liveUrl: "https://finventory-production.surge.sh",
    outcome:
      "Deployed and in use: businesses run their daily accounts, reports and records in one system.",
  },
  slovent: {
    category: "Space Booking Marketplace",
    type: "Product",
    blurb:
      "A digital marketplace designed to connect people looking for creative and event spaces with venue owners.",
    tagline: "Hourly space booking for studios and venues in Karachi.",
    role: "Product design & full-stack development",
    overview: [
      "SLOVENT is a space-booking marketplace built for Karachi. Studios and venue owners list their spaces by the hour, and customers can find and book them without back-and-forth calls.",
      "Every booking goes through a host confirmation flow, so owners stay in control of their calendar. A separate admin dashboard gives the team a full view of spaces, bookings and users.",
    ],
    highlights: [
      {
        title: "Venue listings",
        text: "Studios and venue owners publish their spaces with hourly pricing and photos.",
      },
      {
        title: "Space discovery",
        text: "Customers browse and filter spaces to find the right fit for their event or shoot.",
      },
      {
        title: "Booking workflows",
        text: "Customers pick a date and time slot, send a request, and the host confirms or declines it.",
      },
      {
        title: "Host & customer experience",
        text: "Host and admin dashboards keep spaces, bookings and users in one place.",
      },
    ],
    features: [
      "Browse studios and venues",
      "Hourly pricing and time slots",
      "Booking request flow",
      "Host confirmation",
      "Host and admin dashboards",
      "Responsive on mobile and desktop",
    ],
    stack: ["Booking marketplace", "Admin dashboard", "Host confirmation", "Web app"],
    liveUrl: "https://slovent.up.railway.app",
    outcome:
      "A live marketplace where hosts list spaces and customers book them by the hour, with admin oversight built in.",
  },
  haalchaal: {
    category: "Mobile App • AI Voice",
    type: "In-House Product",
    blurb:
      "Daily AI-powered parent-care app keeping overseas families connected to their elderly parents in Pakistan through scheduled Urdu AI voice check-ins.",
    tagline: "Daily AI-powered parent-care app keeping overseas families connected to their elderly parents in Pakistan.",
    role: "Product design, mobile & AI voice engineering",
    overview: [
      "HaalChaal is an in-house parent-care mobile application built for overseas families caring for elderly parents in Pakistan. It places warm, natural daily wellness calls in Urdu and immediately delivers structured post-call summaries to family members.",
      "With a calm Home dashboard, weekly Call Timeline, Care Circle escalation alerts, and custom Care Notes, families stay informed across time zones without relying on manual phone tag.",
    ],
    highlights: [
      {
        title: "Scheduled Urdu AI Voice Check-ins",
        text: "Automated, natural daily wellness calls in Urdu with instant post-call summaries for family members.",
      },
      {
        title: "Smart Escalation & Care Circle",
        text: "Automatically alerts local responders and family members on missed calls or urgent health/safety flags.",
      },
      {
        title: "Unified Care Hub",
        text: "Clean Home, Timeline, Care Circle, and Settings experience to manage weekly schedules, call status, and care notes.",
      },
      {
        title: "Weekly Digest & Personal Prompts",
        text: "Send custom messages or medication reminders for the AI to weave naturally into the next check-in call.",
      },
    ],
    features: [
      "Scheduled Urdu AI voice check-in calls",
      "Instant post-call family summaries",
      "Weekly Call Timeline & digest reports",
      "Care Circle local responder escalation",
      "Custom messages & Care Notes for next call",
      "Cross-time-zone schedule management",
    ],
    stack: ["React Native", "Urdu AI Voice Agent", "LLM Summaries", "Node.js", "PostgreSQL"],
    outcome:
      "A calm, high-trust mobile care hub giving overseas families daily peace of mind and immediate escalation visibility.",
  },
  "rmi-surfaces": {
    category: "Business Website",
    type: "Client project",
    blurb:
      "A responsive company website for a house construction and renovation business, covering services, product range and showroom details.",
    tagline: "Website for a house construction and renovation company.",
    role: "Web design & development",
    overview: [
      "RMI Surfaces is a house construction and renovation company. Their website introduces the company, explains their services, and shows the full product range, including tiles and other materials.",
      "Visitors can explore products, check showroom hours and find everything they need to plan a visit. The site is fully responsive, so it works well on phones, tablets and desktops.",
    ],
    highlights: [
      {
        title: "Services",
        text: "Clear sections for construction, renovation and related services.",
      },
      {
        title: "Product range",
        text: "A showcase of tiles, materials and other products on offer.",
      },
      {
        title: "Showroom info",
        text: "Hours and visiting details, easy to find on any device.",
      },
      {
        title: "Fully responsive",
        text: "A smooth experience on mobile, tablet and desktop.",
      },
    ],
    features: [
      "Service pages",
      "Product range with tiles and materials",
      "Showroom hours and visit info",
      "Contact and inquiry sections",
      "Mobile-first responsive layout",
      "Fast, image-led design",
    ],
    stack: ["Responsive website", "Services", "Product range", "Showroom info"],
    outcome:
      "A clean, responsive website that shows the company's work and gets customers to the showroom.",
  },
};

export function getProjectDetail(project: Project): ProjectDetail {
  const known = details[project.slug];
  if (known) return known;

  const firstLine = project.summary.split(".")[0]?.trim() || project.summary;
  return {
    category: project.category,
    type: "Project",
    blurb: project.summary,
    tagline: `${firstLine}.`,
    role: "Design & development",
    overview: [project.summary],
    highlights: project.tags.map((t) => ({ title: t, text: project.summary })),
    features: project.tags,
    stack: project.tags,
    outcome: "",
  };
}

const preferredOrder = ["finventory", "slovent", "haalchaal", "rmi-surfaces"];

export function orderProjects(projects: Project[]): Project[] {
  const rank = (slug: string) => {
    const i = preferredOrder.indexOf(slug);
    return i === -1 ? preferredOrder.length : i;
  };
  return [...projects].sort((a, b) => rank(a.slug) - rank(b.slug));
}
