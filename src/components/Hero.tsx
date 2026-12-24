import Link from "next/link";
import { ArrowRight, CalendarCheck, MapPin, ShieldCheck, Sparkles, Star } from "lucide-react";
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
    <section id="top" className="relative overflow-hidden pt-[7.5rem] pb-10 sm:pt-32 sm:pb-12">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="animate-float-slow absolute -top-32 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-indigo-600/25 blur-[130px]" />
        <div className="animate-float-slower absolute top-24 -left-32 h-[360px] w-[360px] rounded-full bg-cyan-500/15 blur-[110px]" />
        <div className="animate-float-slow absolute top-48 -right-24 h-[380px] w-[380px] rounded-full bg-fuchsia-500/15 blur-[120px]" />
        {/* Angled ribbon stripes */}
        <div className="ribbon-stripes absolute top-40 -left-24 hidden h-28 w-[560px] rotate-[-18deg] opacity-60 lg:block" />
        <div className="ribbon-stripes absolute -right-32 bottom-10 hidden h-24 w-[420px] rotate-[16deg] opacity-50 lg:block" />
      </div>

      <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 xl:gap-14">
        {/* Copy */}
        <div className="min-w-0">
          <div className="hero-in flex flex-wrap items-center gap-2">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-slate-200 backdrop-blur sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
              <span className="truncate">Full-stack product studio · Available for new projects</span>
            </span>
            <span className="ribbon-tag">
              <Star className="h-3 w-3" /> Fixed price
            </span>
          </div>

          <div className="hero-in" style={{ animationDelay: "70ms" }}>
            <h1 className="font-display mt-4 text-[2.3rem] leading-[1.04] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.3rem] xl:text-[3.9rem]">
              We build software that{" "}
              <span className="text-gradient">moves your business</span>{" "}
              <span className="font-light italic">forward.</span>
            </h1>
          </div>

          <div className="hero-in" style={{ animationDelay: "130ms" }}>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-300 sm:text-base lg:text-[17px]">
              Infragle designs and builds websites, web apps and mobile apps that
              look sharp, load fast and actually grow your revenue. One expert
              team, from idea to launch and beyond.
            </p>
          </div>

          <div className="hero-in mt-6 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ animationDelay: "190ms" }}>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-6 py-3 text-[15px] font-semibold text-white shadow-[0_16px_40px_-12px_rgba(109,94,252,0.9)] transition hover:brightness-110 sm:text-base"
            >
              Start your project
              <ArrowRight className="h-4.5 w-4.5 transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-[15px] font-semibold text-white backdrop-blur transition hover:border-white/25 hover:bg-white/10 sm:text-base"
            >
              See our work
            </Link>
          </div>

          <div className="hero-in mt-5 flex items-center gap-2 text-xs text-slate-300" style={{ animationDelay: "220ms" }}>
            <MapPin className="h-3.5 w-3.5 text-cyan-300" />
            Based in Karachi, Pakistan — working worldwide
          </div>

          <div className="hero-in mt-6 grid max-w-xl grid-cols-2 gap-2.5 sm:grid-cols-4" style={{ animationDelay: "250ms" }}>
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/8 bg-white/[0.035] px-3.5 py-2.5 backdrop-blur transition hover:border-white/20"
              >
                <div className="font-display text-lg font-bold text-white sm:text-xl">{s.value}</div>
                <div className="mt-0.5 text-[11px] leading-snug text-slate-300">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div className="hero-in relative min-w-0" style={{ animationDelay: "120ms" }}>
          <div className="relative mx-auto w-full max-w-lg pt-0 pb-0 sm:max-w-xl sm:pt-16 sm:pb-16 lg:max-w-none">
            {/* Rotating glow behind window */}
            <div className="absolute inset-x-4 top-20 bottom-20 -z-10 overflow-hidden rounded-[2.5rem]">
              <div className="animate-spin-slow absolute -inset-24 bg-[conic-gradient(from_0deg,rgba(109,94,252,0.75),transparent_28%,rgba(34,211,238,0.65),transparent_62%,rgba(244,114,182,0.5),transparent_85%,rgba(109,94,252,0.75))] opacity-50 blur-3xl" />
            </div>

            {/* Code window */}
            <div className="glass relative overflow-hidden rounded-2xl shadow-2xl">
              {/* Ribbon on top edge */}
              <div className="ribbon-stripes absolute inset-x-0 top-0 h-1.5" />

              <div className="flex items-center gap-2 border-b border-white/10 px-3.5 py-3 sm:px-4">
                <span className="h-3 w-3 rounded-full bg-rose-400/90" />
                <span className="h-3 w-3 rounded-full bg-amber-400/90" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
                <span className="ml-2 truncate rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300 sm:ml-3">
                  infragle/launch.ts
                </span>
              </div>

              <div className="space-y-1.5 overflow-hidden px-3 py-4 font-mono text-[11px] leading-relaxed sm:px-5 sm:py-5 sm:text-[13px]">
                {codeLines.map((line, i) => (
                  <div key={i} className="flex gap-2.5 sm:gap-4" style={{ paddingLeft: `${line.indent * 16}px` }}>
                    <span className="w-3 shrink-0 text-right text-slate-500 select-none sm:w-4">{i + 1}</span>
                    <span className="whitespace-pre">
                      {line.parts.map(([text, cls], j) => (
                        <span key={j} className={cls}>
                          {text}
                        </span>
                      ))}
                      {i === 5 && <span className="animate-blink ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-cyan-300 sm:h-4" />}
                    </span>
                  </div>
                ))}
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-[10px] text-slate-300 sm:px-4 sm:text-[11px]">
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="truncate">Build passed · deployed to production</span>
                </span>
                <span className="shrink-0 font-mono text-slate-200">0 errors</span>
              </div>
            </div>

            {/* Rotated ribbon strip over visual */}
            <div className="pointer-events-none absolute -top-1 -left-4 hidden -rotate-6 lg:block">
              <span className="ribbon-tag shadow-xl">Weekly demos</span>
            </div>
            <div className="pointer-events-none absolute top-28 -right-5 hidden rotate-6 xl:block">
              <span className="ribbon-tag ribbon-pink shadow-xl">
                Live in weeks
              </span>
            </div>

            {/* Floating badge: fixed price */}
            <div className="glass animate-float-slow absolute top-0 right-2 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl sm:flex">
              <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-300" />
              <div>
                <div className="text-xs font-semibold text-white">Fixed price</div>
                <div className="text-[11px] text-slate-300">Agreed before we start</div>
              </div>
            </div>

            {/* Floating badge: delivery */}
            <div className="glass absolute bottom-0 left-2 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl sm:flex">
              <CalendarCheck className="h-5 w-5 shrink-0 text-cyan-300" />
              <div>
                <div className="text-xs font-semibold text-white">Weekly demos</div>
                <div className="text-[11px] text-slate-300">You see progress</div>
              </div>
            </div>

            {/* Floating badge: care plan */}
            <div className="glass animate-float-slower absolute right-2 bottom-0 hidden rounded-2xl px-3.5 py-2.5 shadow-xl sm:block">
              <div className="text-[11px] text-slate-300">Care plan</div>
              <div className="mt-0.5">
                <span className="font-display text-lg leading-none font-bold text-white">$99</span>
                <span className="ml-1 text-[11px] text-slate-300">/month</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
