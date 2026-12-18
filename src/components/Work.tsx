"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import type { Project } from "@/lib/db";

export default function Work({ projects }: { projects: Project[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="work" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrowStyle="bar"
              eyebrow="Selected work"
              title={
                <>
                  Products we are <span className="font-light italic text-gradient">proud of</span>
                </>
              }
              description="A few projects that show how we think, design and build. Your product could be next."
            />
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActive(c)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    active === c
                      ? "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-[0_8px_24px_-10px_rgba(99,102,241,0.9)]"
                      : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <article className="card-glow group flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/[0.035]">
                {/* Cover mockup */}
                <div className={`relative h-52 overflow-hidden bg-gradient-to-br ${p.gradient}`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_50%)]" />
                  <div className="absolute inset-0 bg-black/10 transition duration-500 group-hover:bg-black/0" />

                  {/* Fake app window */}
                  <div className="absolute top-9 left-1/2 w-[82%] -translate-x-1/2 rounded-xl border border-white/25 bg-[#0b0d18]/90 p-3 shadow-2xl backdrop-blur transition duration-500 group-hover:-translate-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-white/40" />
                      <span className="h-2 w-2 rounded-full bg-white/30" />
                      <span className="h-2 w-2 rounded-full bg-white/20" />
                      <span className="ml-2 h-2 w-20 rounded-full bg-white/10" />
                    </div>
                    <div className="mt-3 flex gap-2">
                      <div className="h-14 w-1/3 rounded-lg bg-white/10 p-2">
                        <div className="h-1.5 w-8 rounded bg-white/30" />
                        <div className="mt-2 h-1.5 w-10 rounded bg-white/15" />
                      </div>
                      <div className="flex flex-1 items-end gap-1 rounded-lg bg-white/[0.06] p-2">
                        {[35, 55, 40, 75, 60, 90, 70].map((h, idx) => (
                          <span
                            key={idx}
                            className="flex-1 rounded-sm bg-gradient-to-t from-white/20 to-white/70"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="mt-2 flex gap-2">
                      <div className="h-1.5 flex-1 rounded bg-white/10" />
                      <div className="h-1.5 w-8 rounded bg-white/20" />
                    </div>
                  </div>

                  {/* Metric pill */}
                  <div className="absolute right-4 bottom-4 rounded-xl border border-white/20 bg-black/35 px-3 py-2 backdrop-blur-md">
                    <div className="font-display text-lg leading-none font-bold text-white">{p.metric}</div>
                    <div className="mt-1 text-[10px] tracking-wide text-white/75 uppercase">{p.metricLabel}</div>
                  </div>

                  <span className="absolute top-4 left-4 rounded-full bg-black/35 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
                    {p.category} · {p.year}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">{p.title}</h3>
                      <p className="mt-0.5 text-xs text-slate-400">For {p.client}</p>
                    </div>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-indigo-500 group-hover:to-cyan-500 group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{p.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/8 bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
