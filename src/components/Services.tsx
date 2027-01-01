"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import Reveal from "./Reveal";

type Capability = {
  id: string;
  num: string;
  title: string;
  contactService: string;
  detailHref: string;
  pitch: string;
  deliverables: [string, string, string];
  technologies: string[];
};

const capabilities: Capability[] = [
  {
    id: "ai-agents",
    num: "01",
    title: "AI Agents & Automations",
    contactService: "AI Automation",
    detailHref: "/services/ai-automation",
    pitch:
      "Replace manual bottlenecks with autonomous LLM agents, voice workflows, and deterministic tool integrations connected directly to your operations.",
    deliverables: [
      "Custom AI voice & chat agents with guardrails and human handoff",
      "Event-driven workflow automation across CRM, ERP, and internal APIs",
      "RAG retrieval pipelines over proprietary enterprise knowledge bases",
    ],
    technologies: ["OpenAI / Gemini APIs", "LangChain", "Python", "FastAPI", "n8n", "Vector DBs"],
  },
  {
    id: "web-apps",
    num: "02",
    title: "Web Apps & SaaS",
    contactService: "SaaS / MVP Development",
    detailHref: "/services/web-applications",
    pitch:
      "Full-stack SaaS platforms, customer portals, and internal business systems engineered for security, multi-tenancy, and long-term velocity.",
    deliverables: [
      "Multi-tenant SaaS architecture with RBAC and subscription billing",
      "Real-time operational dashboards, reporting, and REST/GraphQL APIs",
      "Automated testing, CI/CD pipelines, and production observability",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    id: "web-dev",
    num: "03",
    title: "Web Development",
    contactService: "Website Development",
    detailHref: "/services/web-development",
    pitch:
      "High-converting corporate websites and product showcases engineered for sub-second speed, editorial clarity, and technical SEO authority.",
    deliverables: [
      "Bespoke responsive brand architecture built for B2B conversion",
      "Interactive scoping tools, lead capture, and direct CRM integration",
      "Core Web Vitals optimization, structured metadata, and CMS readiness",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
  },
  {
    id: "mobile-apps",
    num: "04",
    title: "Mobile App Development",
    contactService: "Mobile App Development",
    detailHref: "/services/mobile-apps",
    pitch:
      "Native-feel iOS and Android applications delivered from a unified codebase with offline-first sync, push notifications, and store-ready polish.",
    deliverables: [
      "Cross-platform iOS & Android apps with smooth 60fps UI",
      "Secure authentication, offline sync, and real-time push alerts",
      "End-to-end App Store and Google Play release management",
    ],
    technologies: ["React Native", "Flutter", "TypeScript", "Node.js", "Firebase", "AWS"],
  },
  {
    id: "data-cloud",
    num: "05",
    title: "Data & Cloud Engineering",
    contactService: "Data & Cloud Engineering",
    detailHref: "/services/data-cloud",
    pitch:
      "Modernize fragmented data into governed cloud warehouses, automated ETL/ELT pipelines, and resilient infrastructure built for 99.9% uptime.",
    deliverables: [
      "Fault-tolerant ETL/ELT pipelines and real-time data ingestion",
      "Governed Snowflake, PostgreSQL, and Microsoft Fabric analytics layers",
      "Scalable AWS/Azure cloud architecture with IaC and cost governance",
    ],
    technologies: ["PostgreSQL", "Snowflake", "Microsoft Fabric", "Python", "AWS", "Azure"],
  },
];

function ServiceDetailContent({ service }: { service: Capability }) {
  return (
    <div key={service.id} className="panel-snap flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-[#262626] pb-4">
          <span className="font-mono text-xs font-semibold tracking-[0.18em] text-accent uppercase">
            {service.num} / PRACTICE AREA
          </span>
          <Link
            href={service.detailHref}
            className="text-xs font-semibold text-muted-dark transition hover:text-on-dark"
          >
            Full Details →
          </Link>
        </div>

        <h3 className="font-display mt-6 text-2xl font-semibold tracking-tight text-on-dark sm:text-[1.9rem]">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          {service.pitch}
        </p>

        <div className="mt-7">
          <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
            Key Deliverables
          </p>
          <ul className="mt-3.5 space-y-2.5">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-on-dark/90"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 border-t border-[#262626] pt-5">
          <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-muted-dark uppercase">
            Core Technologies
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {service.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#262626] bg-[#1A1A1A] px-2.5 py-1 text-xs font-medium text-on-dark/85"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 pt-2">
        <Link
          href={`/contact?service=${encodeURIComponent(service.contactService)}#contact`}
          className="btn btn-accent"
        >
          Discuss This Service
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export default function Services() {
  const [activeId, setActiveId] = useState<string>(capabilities[0].id);
  const active = capabilities.find((c) => c.id === activeId) ?? capabilities[0];

  return (
    <section id="services" className="border-t border-[#E5E5E5] bg-[#FAFAFA] py-20 text-ink sm:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                03 / CAPABILITIES
              </p>
              <h2 className="font-display mt-3.5 text-[2rem] leading-[1.08] font-semibold tracking-tight text-ink sm:text-[2.5rem] lg:text-[2.85rem]">
                Five core engineering practices.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <Link href="/services" className="btn btn-outline">
              All Capabilities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Desktop: 45% Interactive List / 55% Dark Detail Panel */}
        <div className="mt-12 hidden lg:grid lg:grid-cols-[0.45fr_0.55fr] lg:items-stretch lg:gap-8">
          <div className="flex flex-col justify-between border-y border-[#E5E5E5] divide-y divide-[#E5E5E5]">
            {capabilities.map((cap) => {
              const isActive = cap.id === active.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onMouseEnter={() => setActiveId(cap.id)}
                  onFocus={() => setActiveId(cap.id)}
                  onClick={() => setActiveId(cap.id)}
                  className={`group relative flex w-full cursor-pointer items-center justify-between gap-4 py-6 pr-4 pl-5 text-left transition-colors ${
                    isActive ? "bg-white" : "hover:bg-white/60"
                  }`}
                >
                  <span
                    className={`absolute inset-y-0 left-0 w-[3px] transition-colors ${
                      isActive ? "bg-accent" : "bg-transparent group-hover:bg-accent/40"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs font-semibold tracking-[0.16em] ${
                        isActive ? "text-accent" : "text-muted"
                      }`}
                    >
                      {cap.num}
                    </span>
                    <span
                      className={`font-display text-lg font-semibold tracking-tight transition-colors ${
                        isActive ? "text-ink" : "text-muted group-hover:text-ink"
                      }`}
                    >
                      {cap.title}
                    </span>
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isActive
                        ? "translate-x-0.5 text-accent"
                        : "text-muted/60 group-hover:translate-x-0.5 group-hover:text-ink"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#262626] bg-[#141414] p-8 text-on-dark">
            <ServiceDetailContent service={active} />
          </div>
        </div>

        {/* Mobile: Clean Accordion */}
        <div className="mt-10 border-y border-[#E5E5E5] divide-y divide-[#E5E5E5] lg:hidden">
          {capabilities.map((cap) => {
            const isOpen = cap.id === activeId;
            return (
              <div key={cap.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveId(isOpen ? "" : cap.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="flex items-baseline gap-3.5">
                    <span
                      className={`font-mono text-xs font-semibold tracking-[0.16em] ${
                        isOpen ? "text-accent" : "text-muted"
                      }`}
                    >
                      {cap.num}
                    </span>
                    <span className="font-display text-lg font-semibold tracking-tight text-ink">
                      {cap.title}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-accent" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="mb-5 rounded-2xl border border-[#262626] bg-[#141414] p-5 text-on-dark sm:p-6">
                    <ServiceDetailContent service={cap} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
