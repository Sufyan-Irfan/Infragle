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
  contactService: string;
  roadmap: [Milestone, Milestone, Milestone];
  stack: string[];
  squad: string;
  timeline: string;
};

const blueprintTracks: BlueprintTrack[] = [
  {
    id: "web-saas",
    tab: "Web / SaaS",
    contactService: "SaaS / MVP Development",
    roadmap: [
      { window: "Wk 1–2", label: "Architecture & UI" },
      { window: "Wk 3–6", label: "Core Build" },
      { window: "Wk 7–8", label: "QA & Launch" },
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
    squad: "Senior Architect + Full-Stack Team",
    timeline: "6–8 Weeks",
  },
  {
    id: "mobile",
    tab: "Mobile App",
    contactService: "Mobile App Development",
    roadmap: [
      { window: "Wk 1–2", label: "UX & Prototype" },
      { window: "Wk 3–7", label: "iOS/Android Build" },
      { window: "Wk 8–10", label: "Store Release" },
    ],
    stack: ["React Native", "Flutter", "TypeScript", "Node.js", "Firebase"],
    squad: "Mobile Lead + Backend Engineer",
    timeline: "8–10 Weeks",
  },
  {
    id: "ai-agents",
    tab: "AI Agents",
    contactService: "AI Automation",
    roadmap: [
      { window: "Wk 1", label: "Workflow & Prompts" },
      { window: "Wk 2–3", label: "Agent & API Integration" },
      { window: "Wk 4", label: "Eval & Deploy" },
    ],
    stack: ["Python", "LangChain", "OpenAI / Gemini", "FastAPI", "n8n"],
    squad: "Senior Architect + AI Engineer",
    timeline: "2–4 Weeks",
  },
  {
    id: "data-cloud",
    tab: "Data & Cloud",
    contactService: "Data & Cloud Engineering",
    roadmap: [
      { window: "Wk 1", label: "Schema & Infra" },
      { window: "Wk 2–4", label: "ETL/Streaming Pipelines" },
      { window: "Wk 5–6", label: "Monitoring & Scale" },
    ],
    stack: ["AWS", "Databricks", "Apache Spark", "dbt", "Kafka"],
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
        </div>

        {/* Right Column: Live Engineering Blueprint Widget */}
        <div className="relative min-w-0">
          {/* Subtle warm burnt-orange radial glow behind the card */}
          <div
            className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#C84B17]/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#141414]/90 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
            {/* Thin 1px top-edge gradient highlight */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C84B17]/65 to-transparent"
              aria-hidden="true"
            />

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#C84B17] uppercase">
                DELIVERY BLUEPRINT
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Accepting Q1 Projects
              </span>
            </div>

            {/* 4 Compact Segmented Pill Tabs */}
            <div
              className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-[#0E0E0E]/80 p-1 sm:grid-cols-4"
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
                        ? "border border-white/15 bg-white/10 text-white shadow-xs"
                        : "border border-transparent text-[#A1A1AA] hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C84B17]" aria-hidden="true" />
                    )}
                    <span>{track.tab}</span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic 3-Part Engineering Breakdown */}
            <div key={active.id} className="panel-snap mt-5 space-y-5">
              {/* Part 1: Delivery Roadmap */}
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#A1A1AA] uppercase">
                  Delivery Roadmap
                </p>
                <ol className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {active.roadmap.map((step, idx) => (
                    <li
                      key={step.window}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-semibold text-[#C84B17]">
                          {step.window}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium leading-snug text-zinc-100">
                        {step.label}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Part 2: Core Stack */}
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#A1A1AA] uppercase">
                  Core Stack
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {active.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Part 3: Assigned Squad & Timeline */}
              <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#A1A1AA] uppercase">
                    Assigned Squad
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white sm:text-[13px]">
                    {active.squad}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#A1A1AA] uppercase">
                    Est. Timeline
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-white">
                    {active.timeline}
                  </p>
                </div>
              </div>
            </div>

            {/* Crisp White CTA Button Footer */}
            <div className="mt-5 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={handleLockScope}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#0E0E0E] transition hover:bg-zinc-200"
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
