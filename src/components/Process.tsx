"use client";

import { useEffect, useRef, useState } from "react";
import {
  ClipboardList,
  Code2,
  PenTool,
  Rocket,
  Search,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import { processNote, processSteps } from "@/lib/site";

const icons: LucideIcon[] = [Search, ClipboardList, PenTool, Code2, Rocket];
const RING_R = 54;
const RING_C = 2 * Math.PI * RING_R;

export default function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [fill, setFill] = useState(0);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const list = listRef.current;
      if (!list) return;
      const rect = list.getBoundingClientRect();
      const anchor = window.innerHeight * 0.45;
      const total = Math.max(1, rect.height);
      setFill(Math.min(1, Math.max(0, (anchor - rect.top) / total)));

      const items = Array.from(list.querySelectorAll<HTMLElement>("[data-step]"));
      let current = 0;
      items.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= anchor) current = i;
      });
      setActive(current);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const step = processSteps[active] ?? processSteps[0];
  const ActiveIcon = icons[active] ?? Search;
  const progress = (active + 1) / processSteps.length;

  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-white/10 bg-navy py-20 text-white sm:py-28"
    >
      <div className="hero-grid-dark pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_80%_10%,#000_10%,transparent_75%)]" />
      <div className="pointer-events-none absolute top-1/3 -left-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />

      <div className="container-x relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Left: sticky progress panel */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <span className="eyebrow eyebrow-dark">05 — Our Process</span>
            <h2 className="font-display mt-5 max-w-xl text-[2rem] leading-[1.08] font-semibold text-white sm:text-[2.6rem]">
              From the first conversation to the{" "}
              <span className="text-sky">final launch.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/65">
              A clear path with five defined stages. You always know what is
              happening and what comes next.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-9 flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.045] p-5 sm:gap-6 sm:p-6">
              {/* Progress ring */}
              <div className="relative h-[116px] w-[116px] shrink-0 sm:h-[128px] sm:w-[128px]">
                <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r={RING_R}
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r={RING_R}
                    fill="none"
                    stroke="#3978d5"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={RING_C}
                    strokeDashoffset={RING_C * (1 - progress)}
                    style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.22,1,0.36,1)" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-[2rem] leading-none font-semibold text-white">
                    {step.step}
                  </span>
                  <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-white/45">
                    / 0{processSteps.length}
                  </span>
                </div>
              </div>

              <div key={step.step} className="page-enter min-w-0">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-sky uppercase">
                  <ActiveIcon className="h-4 w-4" />
                  Step {step.step}
                </span>
                <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{step.description}</p>
              </div>
            </div>

            <p className="mt-6 border-l-2 border-accent pl-4 text-sm leading-relaxed text-white/60">
              {processNote}
            </p>
          </Reveal>
        </div>

        {/* Right: scroll-driven timeline */}
        <ol ref={listRef} className="relative">
          <span
            className="pointer-events-none absolute top-4 bottom-4 left-3 w-px bg-white/12"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute top-4 left-3 w-[2px] -translate-x-[0.5px] rounded-full bg-accent transition-[height] duration-200 ease-out"
            style={{ height: `calc((100% - 32px) * ${fill})` }}
            aria-hidden="true"
          />

          {processSteps.map((s, i) => {
            const Icon = icons[i] ?? Search;
            const isActive = i === active;
            const isDone = i < active;
            return (
              <li
                key={s.step}
                data-step
                className="relative pb-8 pl-14 last:pb-0"
              >
                <span
                  className={`absolute top-2.5 left-0 z-10 grid h-6 w-6 place-items-center rounded-full border-2 transition-all duration-300 ${
                    isActive
                      ? "scale-110 border-accent bg-accent"
                      : isDone
                        ? "border-accent bg-navy"
                        : "border-white/25 bg-navy"
                  }`}
                  aria-hidden="true"
                >
                  {isActive && <span className="h-2 w-2 rounded-full bg-white" />}
                </span>

                <div
                  className={`rounded-2xl border p-5 transition-all duration-500 sm:p-6 ${
                    isActive
                      ? "translate-x-0 border-white/20 bg-white/[0.07]"
                      : "border-white/[0.06] bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-lg transition-colors duration-300 ${
                        isActive ? "bg-accent text-white" : "bg-white/10 text-sky"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span
                      className={`font-display text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
                        isActive ? "text-sky" : "text-white/35"
                      }`}
                    >
                      Step {s.step}
                    </span>
                  </div>
                  <h3
                    className={`font-display mt-4 text-xl font-semibold tracking-tight transition-colors sm:text-[1.4rem] ${
                      isActive ? "text-white" : isDone ? "text-white/70" : "text-white/45"
                    }`}
                  >
                    {s.title}
                  </h3>
                  <p
                    className={`mt-2 max-w-lg text-sm leading-relaxed transition-colors ${
                      isActive ? "text-white/70" : "text-white/40"
                    }`}
                  >
                    {s.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
