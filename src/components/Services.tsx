import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function AiNodeGraphic() {
  return (
    <div className="mt-6 rounded-xl border border-dark-line bg-dark-card/90 p-4 sm:p-5">
      <svg
        viewBox="0 0 420 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        aria-hidden="true"
      >
        {/* Connector lines */}
        <line x1="108" y1="42" x2="156" y2="42" stroke="#C84B17" strokeWidth="1.75" strokeDasharray="4 3" />
        <line x1="264" y1="42" x2="312" y2="42" stroke="#C84B17" strokeWidth="1.75" />
        <polygon points="154,38 161,42 154,46" fill="#C84B17" />
        <polygon points="310,38 317,42 310,46" fill="#C84B17" />

        {/* Node 1: Trigger */}
        <rect x="8" y="20" width="100" height="44" rx="10" fill="#141414" stroke="#2A2A2A" strokeWidth="1.2" />
        <circle cx="24" cy="42" r="3.5" fill="#A1A1AA" />
        <text x="36" y="46" fill="#FAFAFA" fontSize="11" fontWeight="600" fontFamily="system-ui, sans-serif">
          Trigger
        </text>

        {/* Node 2: AI Agent (Highlighted) */}
        <rect x="160" y="16" width="104" height="52" rx="12" fill="rgba(200,75,23,0.14)" stroke="#C84B17" strokeWidth="1.5" />
        <circle cx="177" cy="42" r="4" fill="#C84B17" />
        <text x="189" y="46" fill="#FAFAFA" fontSize="11.5" fontWeight="700" fontFamily="system-ui, sans-serif">
          AI Agent
        </text>

        {/* Node 3: Action */}
        <rect x="316" y="20" width="96" height="44" rx="10" fill="#141414" stroke="#2A2A2A" strokeWidth="1.2" />
        <circle cx="332" cy="42" r="3.5" fill="#C84B17" />
        <text x="344" y="46" fill="#FAFAFA" fontSize="11" fontWeight="600" fontFamily="system-ui, sans-serif">
          Action
        </text>
      </svg>
    </div>
  );
}

function WebAppGraphic() {
  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-line bg-paper p-3.5">
      <div className="flex items-center gap-1.5 border-b border-line pb-2.5">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="ml-2 h-1.5 w-16 rounded-full bg-line" />
      </div>
      <div className="mt-3 grid grid-cols-[36px_1fr] gap-2.5">
        <div className="space-y-1.5 rounded-md bg-surface p-1.5">
          <div className="h-1.5 w-full rounded-full bg-accent" />
          <div className="h-1.5 w-4/5 rounded-full bg-line" />
          <div className="h-1.5 w-3/5 rounded-full bg-line" />
        </div>
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md border border-line bg-card p-2">
              <div className="h-1.5 w-8 rounded-full bg-line" />
              <div className="mt-1.5 h-2 w-12 rounded-full bg-charcoal" />
            </div>
            <div className="rounded-md border border-line bg-card p-2">
              <div className="h-1.5 w-8 rounded-full bg-line" />
              <div className="mt-1.5 h-2 w-10 rounded-full bg-accent" />
            </div>
          </div>
          <div className="h-5 rounded-md border border-line bg-card px-2 py-1.5">
            <div className="h-1.5 w-3/4 rounded-full bg-surface" />
          </div>
        </div>
      </div>
    </div>
  );
}

function WebDevGraphic() {
  return (
    <div className="mt-6 flex items-end gap-2.5 rounded-xl border border-line bg-paper p-3.5">
      {/* Desktop wireframe */}
      <div className="flex-1 rounded-lg border border-line bg-card p-2.5">
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-8 rounded-full bg-charcoal" />
          <span className="h-1.5 w-10 rounded-full bg-line" />
        </div>
        <div className="mt-2.5 h-2.5 w-3/4 rounded-full bg-charcoal/85" />
        <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-line" />
        <div className="mt-3 flex gap-1.5">
          <span className="h-4 w-12 rounded-sm bg-accent" />
          <span className="h-4 w-10 rounded-sm border border-line bg-surface" />
        </div>
      </div>
      {/* Mobile wireframe */}
      <div className="w-11 shrink-0 rounded-lg border border-line bg-card p-1.5">
        <div className="mx-auto h-1 w-4 rounded-full bg-line" />
        <div className="mt-2 h-1.5 w-full rounded-full bg-charcoal/80" />
        <div className="mt-1 h-1 w-3/4 rounded-full bg-line" />
        <div className="mt-2 h-3 w-full rounded-xs bg-accent" />
      </div>
    </div>
  );
}

function MobileAppGraphic() {
  return (
    <div className="mt-6 flex justify-center rounded-xl border border-line bg-paper px-4 py-3.5">
      <div className="w-32 rounded-2xl border border-line bg-card p-2.5 shadow-xs">
        <div className="mx-auto h-1 w-7 rounded-full bg-line" />
        <div className="mt-2.5 flex items-center justify-between">
          <span className="h-1.5 w-10 rounded-full bg-charcoal" />
          <span className="h-2.5 w-2.5 rounded-full bg-soft ring-1 ring-accent/40" />
        </div>
        <div className="mt-2.5 space-y-1.5">
          <div className="h-4 rounded-md bg-surface" />
          <div className="h-4 rounded-md bg-surface" />
        </div>
        <div className="mt-2.5 h-4 rounded-md bg-accent" />
      </div>
    </div>
  );
}

function DataCloudGraphic() {
  return (
    <div className="mt-6 rounded-xl border border-line bg-paper p-3.5">
      <svg
        viewBox="0 0 260 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        aria-hidden="true"
      >
        {/* Flow paths */}
        <path d="M58 26 H102 C110 26 110 44 118 44 H130" stroke="#C84B17" strokeWidth="1.5" />
        <path d="M58 62 H102 C110 62 110 44 118 44 H130" stroke="#E5E5E5" strokeWidth="1.5" />
        <line x1="178" y1="44" x2="204" y2="44" stroke="#C84B17" strokeWidth="1.5" />

        {/* Left source nodes */}
        <rect x="8" y="14" width="50" height="24" rx="6" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="1.2" />
        <rect x="18" y="24" width="30" height="4" rx="2" fill="#141414" fillOpacity="0.25" />

        <rect x="8" y="50" width="50" height="24" rx="6" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="1.2" />
        <rect x="18" y="60" width="30" height="4" rx="2" fill="#141414" fillOpacity="0.25" />

        {/* Center pipeline hub */}
        <rect x="130" y="26" width="48" height="36" rx="8" fill="#FFF3ED" stroke="#C84B17" strokeWidth="1.4" />
        <circle cx="154" cy="44" r="5" fill="#C84B17" />

        {/* Right cloud stack */}
        <rect x="204" y="20" width="48" height="14" rx="4" fill="#141414" />
        <rect x="204" y="38" width="48" height="14" rx="4" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="1.2" />
        <rect x="204" y="56" width="48" height="14" rx="4" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

type BentoService = {
  id: string;
  href: string;
  title: string;
  description: string;
  pills: [string, string, string];
  colSpan: string;
  dark?: boolean;
  graphic: React.ReactNode;
};

const bentoServices: BentoService[] = [
  {
    id: "ai-agents",
    href: "/services/ai-automation",
    title: "AI Agents & Automations",
    description:
      "Autonomous agents, workflow automation, and LLM integrations built around your real operations.",
    pills: ["AI Agents", "Workflow Automation", "LLM Integrations"],
    colSpan: "lg:col-span-7",
    dark: true,
    graphic: <AiNodeGraphic />,
  },
  {
    id: "web-apps",
    href: "/services/web-applications",
    title: "Web Apps & SaaS",
    description:
      "Full-stack dashboards, customer portals, and scalable SaaS MVPs engineered for daily use.",
    pills: ["Full-Stack Dashboards", "SaaS MVPs", "Role-Based Portals"],
    colSpan: "lg:col-span-5",
    graphic: <WebAppGraphic />,
  },
  {
    id: "web-dev",
    href: "/services/web-development",
    title: "Web Development",
    description:
      "High-converting brand and marketing websites that load fast, rank well, and clarify your offer.",
    pills: ["Brand Websites", "Next.js & SEO", "Responsive UI"],
    colSpan: "lg:col-span-4",
    graphic: <WebDevGraphic />,
  },
  {
    id: "mobile-apps",
    href: "/services/mobile-apps",
    title: "Mobile App Development",
    description:
      "Native-feel iOS and Android cross-platform apps shipped cleanly from a single codebase.",
    pills: ["iOS & Android", "React Native", "Store Release"],
    colSpan: "lg:col-span-4",
    graphic: <MobileAppGraphic />,
  },
  {
    id: "data-cloud",
    href: "/services",
    title: "Data & Cloud Engineering",
    description:
      "Reliable data pipelines, analytics infrastructure, and scalable cloud architecture built to grow.",
    pills: ["Data Pipelines", "Analytics Infra", "Cloud Architecture"],
    colSpan: "lg:col-span-4",
    graphic: <DataCloudGraphic />,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-line bg-paper py-20 text-ink sm:py-28"
    >
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="02 — Services"
              title={
                <>
                  Digital solutions built around{" "}
                  <span className="text-accent">real business needs.</span>
                </>
              }
              description="Five core capabilities — from autonomous AI workflows to full-stack software and cloud data systems."
            />
          </Reveal>
          <Reveal delay={100}>
            <Link href="/services" className="btn btn-outline">
              Explore Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* 12-Column Bento Grid: Row 1 (7 + 5), Row 2 (4 + 4 + 4) */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {bentoServices.map((s, i) => (
            <Reveal key={s.id} delay={i * 70} className={s.colSpan}>
              <Link
                href={s.href}
                className={`card-lift group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 ${
                  s.dark
                    ? "border-dark-line bg-charcoal text-on-dark hover:border-accent/50"
                    : "border-line bg-card text-ink hover:border-accent/40"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`font-display text-xs font-semibold tracking-[0.16em] ${
                        s.dark ? "text-accent" : "text-accent"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        s.dark
                          ? "border-dark-line text-muted-dark group-hover:border-accent group-hover:text-accent"
                          : "border-line text-muted group-hover:border-accent group-hover:text-accent"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h3
                    className={`font-display mt-5 text-[1.35rem] leading-[1.15] font-semibold tracking-tight sm:text-[1.5rem] ${
                      s.dark ? "text-on-dark" : "text-ink"
                    }`}
                  >
                    {s.title}
                  </h3>
                  <p
                    className={`mt-2.5 line-clamp-2 max-w-lg text-sm leading-relaxed ${
                      s.dark ? "text-muted-dark" : "text-muted"
                    }`}
                  >
                    {s.description}
                  </p>

                  {s.graphic}
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 pt-1">
                  {s.pills.map((pill) => (
                    <span
                      key={pill}
                      className={`rounded-md border px-2.5 py-1 text-[11px] font-medium ${
                        s.dark
                          ? "border-dark-line bg-dark-card text-muted-dark"
                          : "border-line bg-surface text-muted"
                      }`}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
