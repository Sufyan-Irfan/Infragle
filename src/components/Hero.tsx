import { ArrowRight, CalendarCheck, Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import { stats } from "@/lib/site";

const codeLines: { indent: number; parts: [string, string][] }[] = [
  { indent: 0, parts: [["const", "text-violet-400"], [" launch", "text-sky-300"], [" = ", "text-slate-400"], ["async", "text-violet-400"], [" () => {", "text-slate-300"]] },
  { indent: 1, parts: [["const", "text-violet-400"], [" idea", "text-sky-300"], [" = ", "text-slate-400"], ["await", "text-violet-400"], [" discover(you);", "text-slate-300"]] },
  { indent: 1, parts: [["const", "text-violet-400"], [" design", "text-sky-300"], [" = ", "text-slate-400"], ["await", "text-violet-400"], [" craft(idea);", "text-slate-300"]] },
  { indent: 1, parts: [["const", "text-violet-400"], [" app", "text-sky-300"], [" = ", "text-slate-400"], ["await", "text-violet-400"], [" build(design);", "text-slate-300"]] },
  { indent: 1, parts: [["return", "text-violet-400"], [" deploy(app, {", "text-slate-300"], [" scale", "text-cyan-300"], [": ", "text-slate-400"], ["true", "text-orange-300"], [" });", "text-slate-300"]] },
  { indent: 0, parts: [["};", "text-slate-300"]] },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-24">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="animate-float-slow absolute -top-32 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-indigo-600/25 blur-[130px]" />
        <div className="animate-float-slower absolute top-24 -left-32 h-[360px] w-[360px] rounded-full bg-cyan-500/15 blur-[110px]" />
        <div className="animate-float-slow absolute top-48 -right-24 h-[380px] w-[380px] rounded-full bg-fuchsia-500/15 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-slate-300 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              Full-stack product studio · Available for new projects
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="font-display mt-6 text-[2.6rem] leading-[1.06] font-bold tracking-tight text-white sm:text-6xl xl:text-[4.4rem]">
              We build software that{" "}
              <span className="text-gradient">moves your business</span> forward.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
              Infragle designs and builds websites, web apps and mobile apps that
              look sharp, load fast and actually grow your revenue. One expert
              team, from idea to launch and beyond.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-7 py-3.5 text-base font-semibold text-white shadow-[0_16px_40px_-12px_rgba(109,94,252,0.9)] transition hover:brightness-110"
              >
                Start your project
                <ArrowRight className="h-4.5 w-4.5 transition group-hover:translate-x-1" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition hover:border-white/25 hover:bg-white/10"
              >
                See our work
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-2xl font-bold text-white">{s.value}</div>
                  <div className="text-xs text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Visual */}
        <Reveal delay={200} className="relative">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            {/* Glow behind window */}
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-indigo-600/30 via-transparent to-cyan-500/25 blur-2xl" />

            {/* Code window */}
            <div className="glass relative overflow-hidden rounded-2xl shadow-2xl">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-rose-400/90" />
                <span className="h-3 w-3 rounded-full bg-amber-400/90" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
                <span className="ml-3 rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-400">
                  infragle/launch.ts
                </span>
              </div>

              <div className="space-y-1.5 px-5 py-5 font-mono text-[13px] leading-relaxed sm:text-sm">
                {codeLines.map((line, i) => (
                  <div key={i} className="flex gap-4" style={{ paddingLeft: `${line.indent * 22}px` }}>
                    <span className="w-4 shrink-0 text-right text-slate-600 select-none">{i + 1}</span>
                    <span className="whitespace-pre">
                      {line.parts.map(([text, cls], j) => (
                        <span key={j} className={cls}>
                          {text}
                        </span>
                      ))}
                      {i === 5 && <span className="animate-blink ml-1 inline-block h-4 w-2 translate-y-0.5 bg-cyan-300" />}
                    </span>
                  </div>
                ))}
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.03] px-4 py-2.5 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Build passed · deployed to production
                </span>
                <span className="font-mono">0 errors</span>
              </div>
            </div>

            {/* Floating badge: Lighthouse */}
            <div className="glass animate-float-slow absolute -top-7 -right-4 hidden rounded-2xl px-4 py-3 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="relative grid h-11 w-11 place-items-center rounded-full">
                  <svg viewBox="0 0 36 36" className="h-11 w-11 -rotate-90">
                    <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
                    <circle cx="18" cy="18" r="15.5" fill="none" stroke="#34d399" strokeWidth="3" strokeDasharray="97.4" strokeDashoffset="1.5" strokeLinecap="round" />
                  </svg>
                  <span className="absolute text-[11px] font-bold text-white">99</span>
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Performance</div>
                  <div className="text-[11px] text-slate-400">Core Web Vitals</div>
                </div>
              </div>
            </div>

            {/* Floating badge: growth */}
            <div className="glass animate-float-slower absolute -bottom-14 right-2 hidden rounded-2xl px-4 py-3 shadow-xl sm:block">
              <div className="text-[11px] text-slate-400">Conversion rate</div>
              <div className="mt-0.5 flex items-end gap-2">
                <span className="font-display text-xl font-bold text-white">+128%</span>
                <span className="mb-1 inline-flex gap-[3px]">
                  {[10, 16, 12, 20, 26].map((h, i) => (
                    <span
                      key={i}
                      className="w-1.5 rounded-sm bg-gradient-to-t from-indigo-500 to-cyan-400"
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </span>
              </div>
            </div>

            {/* Floating badge: delivery */}
            <div className="glass absolute top-1/2 -right-6 hidden -translate-y-1/2 rounded-2xl px-3.5 py-3 shadow-xl xl:block">
              <CalendarCheck className="h-5 w-5 text-cyan-300" />
              <div className="mt-1.5 text-xs font-semibold text-white">On time</div>
              <div className="text-[11px] text-slate-400">98% delivery</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
