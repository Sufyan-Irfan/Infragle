import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

const trustPoints = ["Clear scope", "Clean builds", "Direct collaboration"];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-paper pt-32 pb-20 text-ink sm:pt-40 sm:pb-28">
      {/* Subtle architectural dot-grid background */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#141414_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.055] [mask-image:radial-gradient(ellipse_at_50%_30%,#000_25%,transparent_80%)]"
        aria-hidden="true"
      />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        {/* Copy */}
        <div className="min-w-0">
          <p className="hero-in eyebrow">
            Digital Product &amp; Development Studio
          </p>

          <h1 className="font-display mt-7 text-[2.3rem] leading-[1.04] font-semibold tracking-tight text-ink sm:text-[3.2rem] lg:text-[3.05rem] xl:text-[3.7rem]">
            <span className="hero-line">
              <span style={{ animationDelay: "80ms" }}>We turn ambitious</span>
            </span>
            <span className="hero-line">
              <span style={{ animationDelay: "190ms" }} className="xl:whitespace-nowrap">
                ideas into <span className="hero-highlight">powerful</span>
              </span>
            </span>
            <span className="hero-line">
              <span style={{ animationDelay: "300ms" }} className="xl:whitespace-nowrap">
                digital experiences.
              </span>
            </span>
          </h1>

          <p
            className="hero-fade mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ animationDelay: "480ms" }}
          >
            We design and develop websites, custom software, SaaS products and
            intelligent digital solutions that help businesses move forward.
          </p>

          <div
            className="hero-fade mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "580ms" }}
          >
            <Link href="/projects" className="btn btn-primary">
              Explore Our Work
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Let&apos;s Build Something
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Horizontal trust strip */}
          <ul
            className="hero-fade mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-line pt-6 text-sm font-medium text-ink"
            style={{ animationDelay: "680ms" }}
          >
            {trustPoints.map((point) => (
              <li key={point} className="inline-flex items-center gap-2">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-soft text-accent">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 3-Layer Code-Based Visual Composition */}
        <div className="hero-visual relative min-w-0" style={{ animationDelay: "260ms" }}>
          <div className="relative mx-auto w-full max-w-[540px] py-6 sm:px-4 sm:py-8 lg:max-w-none">
            {/* Soft burnt-orange ambient glow */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.11] blur-3xl sm:h-80 sm:w-80"
              aria-hidden="true"
            />

            {/* Layer 1: Main Card (Web App Browser Mockup) */}
            <div className="relative overflow-hidden rounded-2xl border border-dark-line bg-charcoal text-on-dark shadow-[0_32px_70px_-32px_rgba(20,20,20,0.45)] transition-transform duration-500 hover:-translate-y-1">
              {/* Browser top bar */}
              <div className="flex items-center justify-between border-b border-dark-line bg-dark-card/80 px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-dark-line" />
                  <span className="h-2.5 w-2.5 rounded-full bg-dark-line" />
                  <span className="h-2.5 w-2.5 rounded-full bg-dark-line" />
                </div>
                <div className="rounded-md border border-dark-line bg-charcoal px-3 py-1 font-mono text-[10px] text-muted-dark">
                  app.infragle.io/overview
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-muted-dark">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Live
                </span>
              </div>

              {/* Browser workspace */}
              <div className="grid grid-cols-[52px_1fr] sm:grid-cols-[118px_1fr]">
                {/* Minimal sidebar */}
                <div className="border-r border-dark-line bg-dark-card/40 p-3 sm:p-4">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-sm bg-accent" />
                    <span className="hidden h-2 w-12 rounded-full bg-on-dark/20 sm:block" />
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 rounded-md bg-soft-dark px-2 py-1.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span className="hidden h-1.5 w-11 rounded-full bg-on-dark/70 sm:block" />
                    </div>
                    <div className="flex items-center gap-2 px-2 py-1.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-dark-line" />
                      <span className="hidden h-1.5 w-9 rounded-full bg-on-dark/20 sm:block" />
                    </div>
                    <div className="flex items-center gap-2 px-2 py-1.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-dark-line" />
                      <span className="hidden h-1.5 w-12 rounded-full bg-on-dark/20 sm:block" />
                    </div>
                    <div className="flex items-center gap-2 px-2 py-1.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-dark-line" />
                      <span className="hidden h-1.5 w-8 rounded-full bg-on-dark/20 sm:block" />
                    </div>
                  </div>
                </div>

                {/* Main metrics & chart */}
                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.14em] text-muted-dark uppercase">
                        System Throughput
                      </p>
                      <p className="font-display mt-1 text-xl font-semibold text-on-dark sm:text-2xl">
                        99.98%
                      </p>
                    </div>
                    <span className="rounded-full border border-accent/30 bg-soft-dark px-2.5 py-1 text-[10px] font-semibold text-accent">
                      +18.4%
                    </span>
                  </div>

                  {/* Mini KPI row */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <div className="rounded-lg border border-dark-line bg-dark-card p-2.5">
                      <p className="text-[10px] text-muted-dark">API Latency</p>
                      <p className="font-display mt-0.5 text-sm font-semibold text-on-dark">42 ms</p>
                    </div>
                    <div className="rounded-lg border border-dark-line bg-dark-card p-2.5">
                      <p className="text-[10px] text-muted-dark">Active Pipelines</p>
                      <p className="font-display mt-0.5 text-sm font-semibold text-on-dark">24 running</p>
                    </div>
                  </div>

                  {/* Clean SVG chart */}
                  <div className="mt-4 rounded-xl border border-dark-line bg-dark-card/70 p-3">
                    <svg
                      viewBox="0 0 280 96"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-24 w-full"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="heroChartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#C84B17" stopOpacity="0.32" />
                          <stop offset="100%" stopColor="#C84B17" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <line x1="0" y1="24" x2="280" y2="24" stroke="#2A2A2A" strokeDasharray="3 3" />
                      <line x1="0" y1="54" x2="280" y2="54" stroke="#2A2A2A" strokeDasharray="3 3" />
                      <line x1="0" y1="84" x2="280" y2="84" stroke="#2A2A2A" />
                      <path
                        d="M4 74 C 34 72, 48 56, 78 58 C 108 60, 126 36, 158 40 C 188 44, 210 22, 240 24 C 256 25, 266 16, 276 14 L 276 84 L 4 84 Z"
                        fill="url(#heroChartGrad)"
                      />
                      <path
                        d="M4 74 C 34 72, 48 56, 78 58 C 108 60, 126 36, 158 40 C 188 44, 210 22, 240 24 C 256 25, 266 16, 276 14"
                        stroke="#C84B17"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <circle cx="240" cy="24" r="4" fill="#141414" stroke="#C84B17" strokeWidth="2.2" />
                      <circle cx="276" cy="14" r="3.5" fill="#C84B17" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Layer 2: Floating Card 1 (AI Agent Pill — bottom-left overlap) */}
            <div className="float-slow relative z-10 mt-3 flex max-w-[280px] items-center gap-3 rounded-xl border border-line bg-card px-4 py-3 shadow-[0_20px_44px_-22px_rgba(20,20,20,0.3)] sm:absolute sm:bottom-0 sm:left-0 sm:mt-0">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.06em] text-ink">
                  AI Agent Active
                </p>
                <p className="truncate text-[11px] text-muted">
                  Workflow automated in <span className="font-semibold text-accent">0.4s</span>
                </p>
              </div>
            </div>

            {/* Layer 3: Floating Card 2 (Mobile App — top-right overlap) */}
            <div className="float-slower pointer-events-auto absolute -top-2 right-0 z-10 hidden w-[160px] overflow-hidden rounded-[1.35rem] border border-dark-line bg-dark-card p-3 text-on-dark shadow-[0_24px_50px_-20px_rgba(20,20,20,0.65)] sm:block">
              <div className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-dark-line" />
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold text-on-dark">Mobile App</span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </div>
              <div className="mt-2.5 space-y-1.5 rounded-lg border border-dark-line bg-charcoal p-2">
                <div className="h-1.5 w-12 rounded-full bg-on-dark/25" />
                <div className="flex items-end gap-1 pt-1">
                  <span className="h-3 w-2 rounded-xs bg-dark-line" />
                  <span className="h-5 w-2 rounded-xs bg-dark-line" />
                  <span className="h-4 w-2 rounded-xs bg-dark-line" />
                  <span className="h-7 w-2 rounded-xs bg-accent" />
                  <span className="h-6 w-2 rounded-xs bg-accent/70" />
                </div>
              </div>
              <div className="mt-2.5 rounded-lg bg-accent py-1.5 text-center text-[10px] font-semibold text-white">
                Sync Release
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
