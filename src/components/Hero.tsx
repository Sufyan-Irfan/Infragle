"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

type Milestone = {
  window: string;
  label: string;
};

type BlueprintTrack = {
  id: string;
  tab: string;
  fullTitle: string;
  contactService: string;
  roadmap: [Milestone, Milestone, Milestone];
  deliverableNote: string;
  squad: string;
  timeline: string;
};

const blueprintTracks: BlueprintTrack[] = [
  {
    id: "web-saas",
    tab: "Web / SaaS",
    fullTitle: "Web & SaaS Engineering",
    contactService: "SaaS / MVP Development",
    roadmap: [
      { window: "Wk 1–2", label: "Architecture & UI" },
      { window: "Wk 3–6", label: "Core Build" },
      { window: "Wk 7–8", label: "QA & Launch" },
    ],
    deliverableNote: "Includes production deployment, CI/CD & 100% IP ownership",
    squad: "Senior Architect + Full-Stack Team",
    timeline: "6–8 Weeks",
  },
  {
    id: "mobile",
    tab: "Mobile App",
    fullTitle: "Mobile App Engineering",
    contactService: "Mobile App Development",
    roadmap: [
      { window: "Wk 1–2", label: "UX & Prototype" },
      { window: "Wk 3–7", label: "iOS/Android Build" },
      { window: "Wk 8–10", label: "Store Release" },
    ],
    deliverableNote: "Includes iOS & Android store submission, analytics & full source handover",
    squad: "Mobile Lead + Backend Engineer",
    timeline: "8–10 Weeks",
  },
  {
    id: "ai-agents",
    tab: "AI Agents",
    fullTitle: "AI Agents & Automation",
    contactService: "AI Automation",
    roadmap: [
      { window: "Wk 1", label: "Workflow & Prompts" },
      { window: "Wk 2–3", label: "Agent & API Integration" },
      { window: "Wk 4", label: "Eval & Deploy" },
    ],
    deliverableNote: "Includes custom evals, API guardrails & full source handover",
    squad: "Senior Architect + AI Engineer",
    timeline: "2–4 Weeks",
  },
  {
    id: "data-cloud",
    tab: "Data & Cloud",
    fullTitle: "Data & Cloud Engineering",
    contactService: "Data & Cloud Engineering",
    roadmap: [
      { window: "Wk 1", label: "Schema & Infra" },
      { window: "Wk 2–4", label: "ETL/Streaming Pipelines" },
      { window: "Wk 5–6", label: "Monitoring & Scale" },
    ],
    deliverableNote: "Includes Terraform IaC, automated data contracts & monitoring runbooks",
    squad: "Principal Data + Cloud Engineer",
    timeline: "4–6 Weeks",
  },
];

const heroTrustItems = [
  "100% IP Ownership",
  "Senior-Led Engineering",
  "AI-Native Delivery",
  "In-House Products",
] as const;

export default function Hero() {
  const router = useRouter();
  const [activeId, setActiveId] = useState<string>("ai-agents");
  const active = blueprintTracks.find((t) => t.id === activeId) ?? blueprintTracks[0];

  const handleLockScope = () => {
    const params = new URLSearchParams({ service: active.contactService });
    router.push(`/contact?${params.toString()}#contact`);
  };

  return (
    <section
      id="top"
      data-hero
      className="relative flex min-h-[min(100svh,780px)] flex-col justify-between overflow-hidden bg-[#0E0E0E] pt-24 text-on-dark sm:pt-28"
    >
      {/* Subtle burnt-orange ambient radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 58% at 78% 18%, rgba(200, 75, 23, 0.16) 0%, transparent 65%), radial-gradient(40% 45% at 12% 88%, rgba(200, 75, 23, 0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Faint architectural grid & sweeping SVG wave accent */}
      <div
        className="hero-grid-dark pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_60%_30%,#000_15%,transparent_78%)]"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute right-0 bottom-16 left-0 w-full opacity-[0.16]"
        aria-hidden="true"
      >
        <path
          d="M-40 310 C 260 190, 520 390, 820 240 C 1060 120, 1260 220, 1480 120"
          stroke="#C84B17"
          strokeWidth="1.25"
        />
        <path
          d="M-40 355 C 310 235, 570 420, 870 275 C 1110 155, 1290 250, 1480 165"
          stroke="#FAFAFA"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>

      {/* Main 2-Column Hero Grid */}
      <div className="container-x relative my-auto grid items-center gap-10 py-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:py-10">
        {/* Left Column: Editorial Corporate Copy */}
        <div className="min-w-0">
          <p className="hero-in inline-flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.18em] text-accent uppercase">
            <span className="h-px w-6 bg-accent" aria-hidden="true" />
            SOFTWARE, AI &amp; PRODUCT ENGINEERING
          </p>

          <h1 className="font-display mt-5 text-[2.2rem] leading-[1.05] font-semibold tracking-[-0.035em] text-on-dark sm:text-[3rem] lg:text-[3.35rem]">
            We build production software, AI agents &amp; SaaS.{" "}
            <span className="text-[#C84B17]">Launch faster, lead your market.</span>
          </h1>

          <p className="hero-fade mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            From revenue-ready MVPs to autonomous AI workflows and cloud infrastructure, our senior
            teams ship software built to scale.
          </p>

          <div className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/contact" className="btn btn-accent">
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/#products" className="btn btn-ghost-light">
              Explore Products
            </Link>
          </div>

          <p className="hero-fade mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500">
            <span>100% IP Ownership</span>
            <span aria-hidden="true">·</span>
            <span>NDA Protected</span>
            <span aria-hidden="true">·</span>
            <span>24h Response SLA</span>
          </p>
        </div>

        {/* Right Column: Apple/Linear-Grade Dark Glass Delivery Blueprint */}
        <div className="relative min-w-0">
          {/* Atmospheric radial depth behind the card */}
          <div
            className="pointer-events-none absolute -inset-8 rounded-full opacity-95 blur-3xl"
            style={{
              background:
                "radial-gradient(60% 60% at 76% 18%, rgba(200, 75, 23, 0.16) 0%, transparent 70%), radial-gradient(55% 55% at 22% 84%, rgba(255, 244, 236, 0.05) 0%, transparent 72%)",
            }}
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-3xl border-0 bg-gradient-to-b from-[#1A1715]/95 via-[#131211]/95 to-[#0E0E0E]/95 p-6 ring-1 ring-white/[0.07] shadow-[0_30px_90px_rgba(0,0,0,0.75)] backdrop-blur-2xl sm:p-7">
            {/* Top-edge specular burnt-orange sheen */}
            <div
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#C84B17]/60 to-transparent"
              aria-hidden="true"
            />
            {/* Soft internal top-right burnt-orange bleed */}
            <div
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#C84B17]/[0.12] blur-3xl"
              aria-hidden="true"
            />

            {/* Ultra-Clean Header */}
            <div className="relative">
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#C84B17] uppercase">
                DELIVERY BLUEPRINT
              </span>
            </div>

            {/* Single Recessed Dark Track for Segmented Tabs */}
            <div
              className="relative mt-5 grid grid-cols-2 gap-1 rounded-xl bg-black/45 p-1.5 sm:grid-cols-4"
              role="tablist"
              aria-label="Engineering delivery tracks"
            >
              {blueprintTracks.map((track) => {
                const isActive = track.id === active.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(track.id)}
                    className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-150 ${
                      isActive
                        ? "bg-white/[0.10] text-white shadow-sm"
                        : "bg-transparent text-zinc-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C84B17]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{track.tab}</span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic 3-Part Breakdown */}
            <div key={active.id} className="panel-snap relative mt-6 space-y-5">
              {/* Strong Active Domain Headline + Highlighted Timeline */}
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
                  {active.fullTitle}
                </h2>
                <span className="font-mono text-xs font-semibold text-[#C84B17]">
                  {active.timeline}
                </span>
              </div>

              {/* Connected 3-Step Engineering Pipeline */}
              <div className="relative rounded-2xl bg-white/[0.03] p-4">
                <span
                  className="pointer-events-none absolute top-[23px] right-8 left-8 hidden h-[2px] bg-gradient-to-r from-[#C84B17] via-[#C84B17]/40 to-white/10 sm:block"
                  aria-hidden="true"
                />
                <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-4">
                  {active.roadmap.map((step, idx) => (
                    <li key={step.window} className="relative flex items-start gap-3 sm:block">
                      <span
                        className={`relative z-10 mt-1 flex h-3 w-3 shrink-0 rounded-full sm:mt-0 ${
                          idx === 0
                            ? "bg-[#C84B17] shadow-[0_0_12px_#C84B17]"
                            : idx === 1
                              ? "bg-[#C84B17]/75"
                              : "bg-white/30"
                        }`}
                        aria-hidden="true"
                      />
                      <div className="sm:mt-3">
                        <span className="block font-mono text-[10px] font-medium text-zinc-400">
                          {step.window}
                        </span>
                        <p className="mt-0.5 text-xs font-medium leading-snug text-white">
                          {step.label}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 1-Line Business Deliverable Note */}
              <p className="text-xs leading-relaxed text-zinc-400">{active.deliverableNote}</p>

              {/* Assigned Squad & Timeline */}
              <div className="grid grid-cols-1 gap-3 border-t border-white/[0.06] pt-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
                    Assigned Squad
                  </p>
                  <p className="mt-1 text-xs font-medium text-white sm:text-[13px]">
                    {active.squad}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
                    Delivery Model
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-300 sm:text-[13px]">
                    Fixed Scope · Weekly Demos
                  </p>
                </div>
              </div>
            </div>

            {/* Dark-Glass CTA Button */}
            <div className="relative mt-6">
              <button
                type="button"
                onClick={handleLockScope}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.08] px-4 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:border-[#C84B17] hover:bg-[#C84B17]"
              >
                Lock This Scope
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Enterprise Trust Strip */}
      <div className="relative border-t border-[#262626] bg-[#141414]/70">
        <div className="container-x py-4">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:justify-between">
            {heroTrustItems.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-xs font-medium tracking-wide text-[#A1A1AA] sm:text-sm"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span className="text-on-dark/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
