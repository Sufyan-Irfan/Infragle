"use client";

import { useState } from "react";
import { Bot, Database, Layers, Server, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

type StackGroup = {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  tools: string[];
};

const stackGroups: StackGroup[] = [
  {
    id: "frontend",
    title: "Frontend & Mobile",
    subtitle: "High-speed interfaces and cross-platform native apps.",
    icon: Layers,
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Native", "Flutter"],
  },
  {
    id: "backend",
    title: "Backend & Cloud",
    subtitle: "Resilient APIs, microservices, and cloud infrastructure.",
    icon: Server,
    tools: ["Node.js", "Python", "FastAPI", "AWS", "Azure", "Docker"],
  },
  {
    id: "data",
    title: "Data & Pipelines",
    subtitle: "Modern warehousing, analytics, and automated data flows.",
    icon: Database,
    tools: ["PostgreSQL", "Snowflake", "Microsoft Fabric", "ETL/ELT Pipelines"],
  },
  {
    id: "ai",
    title: "AI & Agents",
    subtitle: "Autonomous workflows, retrieval pipelines, and LLM systems.",
    icon: Bot,
    tools: ["OpenAI / Gemini APIs", "LangChain", "n8n", "Vector Databases"],
  },
];

export default function Technologies() {
  const [selected, setSelected] = useState<string>("all");

  const visibleGroups =
    selected === "all" ? stackGroups : stackGroups.filter((g) => g.id === selected);

  return (
    <section
      id="technology"
      className="dark-section relative overflow-hidden border-t border-dark-line py-20 sm:py-28"
    >
      <div className="hero-grid-dark pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_80%_10%,#000_10%,transparent_75%)]" />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                06 / TECHNOLOGY STACK
              </p>
              <h2 className="font-display mt-3.5 text-[2rem] leading-[1.08] font-semibold tracking-tight text-on-dark sm:text-[2.5rem] lg:text-[2.85rem]">
                Production-grade tools for{" "}
                <span className="text-accent">scalable systems.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-dark">
                Modern frameworks, cloud infrastructure, data platforms, and AI tooling selected for
                reliability and long-term maintainability.
              </p>
            </div>
          </Reveal>

          {/* Filter pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter technology stack"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selected === "all"}
              onClick={() => setSelected("all")}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                selected === "all"
                  ? "border-accent bg-accent text-white"
                  : "border-dark-line bg-dark-card text-muted-dark hover:border-accent/50 hover:text-on-dark"
              }`}
            >
              All
            </button>
            {stackGroups.map((g) => {
              const active = selected === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(g.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-accent bg-accent text-white"
                      : "border-dark-line bg-dark-card text-muted-dark hover:border-accent/50 hover:text-on-dark"
                  }`}
                >
                  {g.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Category Enterprise Grid */}
        <div
          className={`mt-12 grid gap-5 ${
            visibleGroups.length === 1 ? "grid-cols-1 max-w-2xl" : "md:grid-cols-2"
          }`}
        >
          {visibleGroups.map((group, i) => {
            const Icon = group.icon;
            return (
              <div
                key={group.id}
                className="group rounded-2xl border border-dark-line bg-dark-card p-6 transition-colors duration-300 hover:border-accent/50 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-soft-dark text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-on-dark">
                        {group.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-dark">{group.subtitle}</p>
                    </div>
                  </div>
                  <span className="font-display text-xs font-semibold tracking-[0.16em] text-muted-dark/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-lg border border-dark-line bg-charcoal px-3 py-1.5 text-xs font-medium text-on-dark/90 transition-colors group-hover:border-dark-line/80 hover:border-accent/60 hover:text-on-dark"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
