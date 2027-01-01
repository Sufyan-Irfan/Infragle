"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type FilterTab = "All" | "Websites" | "Web & Mobile Apps" | "AI & Data";

const filterTabs: FilterTab[] = ["All", "Websites", "Web & Mobile Apps", "AI & Data"];

function SloventMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface p-4">
      <div className="rounded-lg border border-line bg-card p-3 shadow-xs">
        <div className="flex items-center justify-between border-b border-line pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
          </div>
          <span className="font-mono text-[10px] text-muted">slovent.app/venues</span>
          <span className="rounded bg-soft px-1.5 py-0.5 text-[9px] font-semibold text-accent">
            Hourly Booking
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-line bg-paper p-2.5">
            <div className="h-12 rounded-md bg-charcoal/90 p-2">
              <span className="inline-block rounded bg-accent px-1.5 py-0.5 text-[8px] font-semibold text-white">
                Confirmed
              </span>
            </div>
            <div className="mt-2 h-2 w-3/4 rounded-full bg-charcoal/80" />
            <div className="mt-1 h-1.5 w-1/2 rounded-full bg-line" />
          </div>
          <div className="rounded-lg border border-line bg-paper p-2.5">
            <div className="h-12 rounded-md bg-surface p-2">
              <span className="inline-block rounded border border-line bg-card px-1.5 py-0.5 text-[8px] font-semibold text-ink">
                10:00 – 14:00
              </span>
            </div>
            <div className="mt-2 h-2 w-2/3 rounded-full bg-charcoal/80" />
            <div className="mt-1 h-1.5 w-1/2 rounded-full bg-line" />
          </div>
        </div>
      </div>
    </div>
  );
}

function RmiMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface p-4">
      <div className="flex items-end gap-2.5">
        <div className="flex-1 rounded-lg border border-line bg-card p-3 shadow-xs">
          <div className="flex items-center justify-between border-b border-line pb-2">
            <span className="text-[9px] font-bold tracking-wider text-ink uppercase">RMI Surfaces</span>
            <span className="h-1.5 w-10 rounded-full bg-line" />
          </div>
          <div className="mt-3 h-14 rounded-md bg-charcoal p-2.5 text-on-dark">
            <div className="h-2 w-2/3 rounded-full bg-on-dark/85" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-on-dark/35" />
            <div className="mt-2.5 h-3.5 w-14 rounded-xs bg-accent" />
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            <div className="h-6 rounded bg-surface" />
            <div className="h-6 rounded bg-surface" />
            <div className="h-6 rounded bg-surface" />
          </div>
        </div>
        <div className="w-16 shrink-0 rounded-xl border border-line bg-card p-2 shadow-xs">
          <div className="mx-auto h-1 w-5 rounded-full bg-line" />
          <div className="mt-2 h-10 rounded bg-charcoal" />
          <div className="mt-1.5 h-1.5 w-full rounded bg-surface" />
          <div className="mt-1.5 h-3 w-full rounded bg-accent" />
        </div>
      </div>
    </div>
  );
}

function AiDataMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface p-4">
      <div className="rounded-lg border border-dark-line bg-charcoal p-3 text-on-dark shadow-xs">
        <div className="flex items-center justify-between border-b border-dark-line pb-2">
          <span className="font-mono text-[10px] text-muted-dark">pipeline://etl-agent</span>
          <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Active
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex-1 rounded-md border border-dark-line bg-dark-card p-2 text-center">
            <p className="text-[8px] text-muted-dark uppercase">Ingest</p>
            <p className="font-display mt-0.5 text-[11px] font-semibold text-on-dark">CRM / API</p>
          </div>
          <span className="h-px w-4 bg-accent" />
          <div className="flex-1 rounded-md border border-accent/60 bg-soft-dark p-2 text-center">
            <p className="text-[8px] text-accent uppercase">LLM Router</p>
            <p className="font-display mt-0.5 text-[11px] font-semibold text-on-dark">99.4% Acc</p>
          </div>
          <span className="h-px w-4 bg-accent" />
          <div className="flex-1 rounded-md border border-dark-line bg-dark-card p-2 text-center">
            <p className="text-[8px] text-muted-dark uppercase">Warehouse</p>
            <p className="font-display mt-0.5 text-[11px] font-semibold text-on-dark">Live Sync</p>
          </div>
        </div>
      </div>
    </div>
  );
}

type ClientProject = {
  slug: string;
  title: string;
  category: Exclude<FilterTab, "All">;
  tag: string;
  problem: string;
  outcome: string;
  href: string;
  mockup: React.ReactNode;
};

const clientProjects: ClientProject[] = [
  {
    slug: "slovent",
    title: "SLOVENT",
    category: "Web & Mobile Apps",
    tag: "Space Booking Marketplace",
    problem: "Studios and venue hosts managed hourly bookings manually over calls and DMs.",
    outcome:
      "Launched a full-stack marketplace with real-time slot discovery, host confirmation flows, and an admin console.",
    href: "/projects/slovent",
    mockup: <SloventMockup />,
  },
  {
    slug: "rmi-surfaces",
    title: "RMI Surfaces",
    category: "Websites",
    tag: "Brand & Catalog Website",
    problem: "Outdated web presence failed to present architectural tiles, materials, and showroom details.",
    outcome:
      "Delivered a fast, responsive Next.js showcase engineered for mobile discovery and direct showroom inquiries.",
    href: "/projects/rmi-surfaces",
    mockup: <RmiMockup />,
  },
  {
    slug: "ops-ai-pipeline",
    title: "Autonomous Ops & Data Pipeline",
    category: "AI & Data",
    tag: "AI Agents & Data Engineering",
    problem: "Operations teams spent hours manually triaging inbound records across disconnected tools.",
    outcome:
      "Built an automated LLM routing and ETL sync pipeline cutting manual triage time by over 70%.",
    href: "/services/ai-automation",
    mockup: <AiDataMockup />,
  },
];

export default function SelectedProjects() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const visible =
    activeTab === "All"
      ? clientProjects
      : clientProjects.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className="border-t border-line bg-paper py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="02 — Client Delivery"
              title={
                <>
                  Selected <span className="text-accent">Projects.</span>
                </>
              }
              description="Production websites, applications, and AI systems engineered for measurable business outcomes."
            />
          </Reveal>
          <Reveal delay={80}>
            <Link href="/projects" className="btn btn-outline">
              All Case Studies
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Sleek pill filter tabs */}
        <div
          className="mt-10 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isActive
                    ? "border-charcoal bg-charcoal text-on-dark"
                    : "border-line bg-card text-muted hover:border-accent/50 hover:text-ink"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Project cards grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <article
              key={project.slug}
              className="card-lift group flex h-full flex-col justify-between rounded-2xl border border-line bg-card p-5 transition-colors hover:border-accent/40 sm:p-6"
            >
              <div>
                {project.mockup}

                <div className="mt-5 flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase">
                  <span className="text-accent">{project.category}</span>
                  <span className="h-px w-4 bg-line" />
                  <span className="truncate text-muted">{project.tag}</span>
                </div>

                <h3 className="font-display mt-2.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                  {project.title}
                </h3>

                <dl className="mt-4 space-y-2.5 text-sm leading-relaxed">
                  <div>
                    <dt className="inline font-semibold text-ink">Problem: </dt>
                    <dd className="inline text-muted">{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-ink">Outcome: </dt>
                    <dd className="inline text-muted">{project.outcome}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 border-t border-line pt-4">
                <Link
                  href={project.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                >
                  View Case Study
                  <ArrowUpRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
