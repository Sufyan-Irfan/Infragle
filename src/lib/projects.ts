import type { Project } from "@/lib/db";

export type ProjectHighlight = {
  title: string;
  text: string;
};

export type ProjectDetail = {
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
  slovent: {
    tagline: "Hourly space booking for studios and venues in Karachi.",
    role: "Product design & full-stack development",
    overview: [
      "SLOVENT is a space-booking marketplace built for Karachi. Studios and venue owners list their spaces by the hour, and customers can find and book them without back-and-forth calls.",
      "Every booking goes through a host confirmation flow, so owners stay in control of their calendar. A separate admin dashboard gives the team a full view of spaces, bookings and users.",
    ],
    highlights: [
      {
        title: "Hourly booking",
        text: "Customers pick a space, choose a date and time slot, and send a booking request in a few clicks.",
      },
      {
        title: "Host confirmation",
        text: "Hosts review each request and confirm or decline it, so the calendar stays accurate.",
      },
      {
        title: "Admin dashboard",
        text: "Admins manage spaces, users and bookings from one dashboard.",
      },
      {
        title: "Live product",
        text: "Deployed and running on the web, ready for real hosts and customers.",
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
    tagline: "AI voice check-in calls for elderly parents, with alerts for family abroad.",
    role: "AI product prototype",
    overview: [
      "HaalChaal is an AI voice product built for families who live far from their elderly parents. The system places a friendly check-in call, talks to the parent, and shares the result with the family.",
      "The prototype was built and demoed end to end: a scheduled AI call, a simple update for the family, and an alert when something needs attention.",
    ],
    highlights: [
      {
        title: "AI voice calls",
        text: "Automated check-in calls speak with elderly parents in a natural voice.",
      },
      {
        title: "Family updates",
        text: "Each call becomes a short update that family members abroad can read.",
      },
      {
        title: "Smart alerts",
        text: "When a call is missed or something looks wrong, the family gets an alert.",
      },
      {
        title: "Working prototype",
        text: "Built and demoed as a working product prototype.",
      },
    ],
    features: [
      "Scheduled AI check-in calls",
      "Natural voice conversation",
      "Call summary for the family",
      "Missed-call and status alerts",
      "Simple family dashboard",
      "Prototype ready to extend",
    ],
    stack: ["AI voice agent", "Family alerts", "Product prototype", "Demo"],
    outcome:
      "A working prototype and demo that shows how AI calls can keep families close from any time zone.",
  },
  finventory: {
    tagline: "Multi-company accounting software with vouchers, ledgers and reports.",
    role: "Full-stack development",
    overview: [
      "Finventory is a multi-company accounting system used by businesses every day. It handles the full bookkeeping flow: vouchers, ledgers, cash and bank accounts, and financial reports.",
      "Role-based access keeps data safe across teams, and import/export makes it easy to move records in and out. The product is deployed and in active use.",
    ],
    highlights: [
      {
        title: "Vouchers & ledgers",
        text: "Record vouchers and keep every account ledger up to date.",
      },
      {
        title: "Cash & bank",
        text: "Track cash and bank accounts with clear running balances.",
      },
      {
        title: "Reports",
        text: "See where the numbers stand with the reports a business needs.",
      },
      {
        title: "Roles & access",
        text: "Give each user the right level of access to company data.",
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
  "rmi-surfaces": {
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
    tagline: `${firstLine}.`,
    role: "Design & development",
    overview: [project.summary],
    highlights: project.tags.map((t) => ({ title: t, text: project.summary })),
    features: project.tags,
    stack: project.tags,
    outcome: "",
  };
}
