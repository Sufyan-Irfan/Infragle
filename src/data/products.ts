export type ProductScreen = {
  label: string;
  src: string;
  alt: string;
  url: string;
  cropClassName?: string;
};

export type MobileProductScreen = {
  label: string;
  src: string;
  alt: string;
};

export type ProductRecord = {
  id: string;
  num: string;
  tabLabel: string;
  name: string;
  status: string;
  statusLive: boolean;
  valueProp: string;
  capabilities: [string, string, string];
  ctaLabel: string;
  ctaHref: string;
  screens?: ProductScreen[];
  mobileScreens?: MobileProductScreen[];
};

export const productsData: ProductRecord[] = [
  {
    id: "slovent",
    num: "01",
    tabLabel: "SLOVENT",
    name: "SLOVENT",
    status: "Live",
    statusLive: true,
    valueProp:
      "Two-sided hourly space-booking marketplace connecting studios, meeting rooms, and creative venues with teams in minutes.",
    capabilities: [
      "Instant discovery by location, space category, guest capacity, and live hourly availability",
      "Self-serve host onboarding ('List your space'), structured booking requests, and approval workflows",
      "Protected booking flows with transparent hourly pricing and centralized admin operations",
    ],
    ctaLabel: "Explore Product",
    ctaHref: "/projects/slovent",
    screens: [
      {
        label: "Marketplace Home",
        src: "/projects/Slovent.jpeg",
        alt: "SLOVENT hourly studio and creative space booking marketplace homepage",
        url: "slovent.app",
        cropClassName: "object-cover object-top",
      },
      {
        label: "Browse Spaces",
        src: "/projects/Slovent(2).jpeg",
        alt: "SLOVENT Browse Spaces directory with category, capacity, and hourly rate filters",
        url: "slovent.app/browse",
        cropClassName: "object-cover object-top",
      },
    ],
  },
  {
    id: "haalchaal",
    num: "02",
    tabLabel: "HaalChaal",
    name: "HaalChaal",
    status: "In-House Product",
    statusLive: true,
    valueProp:
      "Daily AI-powered parent-care app keeping overseas families connected to their elderly parents in Pakistan.",
    capabilities: [
      "Scheduled Urdu AI Voice Check-ins: Automated, natural daily wellness calls in Urdu with instant post-call summaries for family members.",
      "Smart Escalation & Care Circle: Automatically alerts local responders and family members on missed calls or urgent health/safety flags.",
      "Unified Care Hub: Clean Home, Timeline, Care Circle, and Settings experience to manage weekly schedules, call status, and care notes.",
    ],
    ctaLabel: "Explore Product",
    ctaHref: "/projects/haalchaal",
    mobileScreens: [
      {
        label: "Home",
        src: "/projects/Haalchaal%202.jpeg",
        alt: "HaalChaal Home dashboard with latest check-in summary, next call schedule, and care notes",
      },
      {
        label: "Call Timeline",
        src: "/projects/Haalchaal3.jpeg",
        alt: "HaalChaal Call Timeline with weekly calendar, weekly summary report, and upcoming scheduled calls",
      },
      {
        label: "Welcome",
        src: "/projects/Haalchaal.jpeg",
        alt: "HaalChaal brand splash screen — Daily check-ins for parents back home",
      },
    ],
  },
];
