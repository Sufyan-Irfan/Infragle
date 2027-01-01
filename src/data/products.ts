export type ProductRecord = {
  id: string;
  num: string;
  tabLabel: string;
  name: string;
  status: "Live" | "In Beta" | "Coming Soon";
  statusLive: boolean;
  valueProp: string;
  capabilities: [string, string, string];
  ctaLabel: string;
  ctaHref: string;
  image?: {
    src: string;
    alt: string;
    url: string;
    cropClassName?: string;
  };
  customVisual?: "haalchaal" | "agent-mesh";
};

export const productsData: ProductRecord[] = [
  {
    id: "finventory",
    num: "01",
    tabLabel: "Finventory",
    name: "Finventory",
    status: "Live",
    statusLive: true,
    valueProp:
      "Multi-company accounting and general ledger SaaS built for real-time financial control, voucher tracking, and one-click audit reporting.",
    capabilities: [
      "Multi-entity company switching with unified vouchers, debit/credit ledgers, and running balances",
      "Instant PDF & Excel ledger exports paired with live Day Summary and account search",
      "Granular role-based user management and structured chart-of-accounts setup",
    ],
    ctaLabel: "Explore Product",
    ctaHref: "/projects/finventory",
    image: {
      src: "/projects/finventory.jpg",
      alt: "Finventory multi-company ledger report and accounting dashboard",
      url: "app.finventory.io/reports/ledger",
      cropClassName: "object-cover object-left-top scale-[1.12] origin-top-left",
    },
  },
  {
    id: "haalchaal",
    num: "02",
    tabLabel: "HaalChaal",
    name: "HaalChaal",
    status: "In Beta",
    statusLive: false,
    valueProp:
      "Autonomous AI voice companion delivering scheduled wellness check-in calls and instant family alerts across global time zones.",
    capabilities: [
      "Natural conversational AI voice check-ins tailored for elderly family members",
      "Automated LLM call summaries and real-time anomaly escalation alerts",
      "Centralized family dashboard for schedule management and call history",
    ],
    ctaLabel: "Request Demo",
    ctaHref: "/contact?service=AI+Automation#contact",
    customVisual: "haalchaal",
  },
  {
    id: "agent-studio",
    num: "03",
    tabLabel: "Agent Mesh",
    name: "Infragle Agent Mesh",
    status: "Coming Soon",
    statusLive: false,
    valueProp:
      "Enterprise AI workflow orchestration layer for deploying, auditing, and scaling internal LLM agents with deterministic guardrails.",
    capabilities: [
      "Role-scoped tool permissions, execution guardrails, and full audit trails",
      "Native connectors for PostgreSQL, Snowflake, Slack, and enterprise REST APIs",
      "Self-hosted cloud deployment preserving 100% enterprise data residency",
    ],
    ctaLabel: "Request Early Access",
    ctaHref: "/contact?service=AI+Automation#contact",
    customVisual: "agent-mesh",
  },
];
