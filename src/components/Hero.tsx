import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarCheck, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="hero-mesh relative overflow-hidden pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
      <div className="hero-grid-dark pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_50%_20%,#000_10%,transparent_78%)]" />
      <div className="dot-grid-light pointer-events-none absolute top-24 right-6 hidden h-40 w-56 opacity-40 lg:block" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        {/* Copy */}
        <div className="min-w-0">
          <p className="hero-in eyebrow eyebrow-dark">
            Digital Product &amp; Development Studio
          </p>

          <h1 className="font-display mt-7 text-[2.3rem] leading-[1.04] font-semibold tracking-tight text-white sm:text-[3.2rem] lg:text-[3.05rem] xl:text-[3.7rem]">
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
            className="hero-fade mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
            style={{ animationDelay: "480ms" }}
          >
            We design and develop websites, custom software, SaaS products and
            intelligent digital solutions that help businesses move forward.
          </p>

          <div
            className="hero-fade mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "580ms" }}
          >
            <Link href="/projects" className="btn btn-light">
              Explore Our Work
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn btn-ghost-light">
              Let&apos;s Build Something
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div
            className="hero-fade mt-11 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-sm text-white/60"
            style={{ animationDelay: "680ms" }}
          >
            <span className="font-display text-xs font-bold tracking-[0.22em] text-white uppercase">
              Ideas to Impact.
            </span>
            <span className="hidden h-4 w-px bg-white/15 sm:block" />
            <span>Karachi, Pakistan · Working with US &amp; UK clients</span>
          </div>
        </div>

        {/* Visual composition */}
        <div className="hero-visual relative min-w-0" style={{ animationDelay: "260ms" }}>
          <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
            {/* Accent block behind */}
            <div className="absolute -top-5 -right-4 h-40 w-40 rounded-3xl bg-accent/80 blur-[1px] sm:h-48 sm:w-48" aria-hidden="true" />
            <div className="absolute -bottom-6 -left-3 h-36 w-36 rounded-3xl border border-white/15 bg-white/5 backdrop-blur-sm sm:h-44 sm:w-44" aria-hidden="true" />

            {/* Main photo frame */}
            <div className="relative ml-auto w-[88%] overflow-hidden rounded-[1.6rem] border border-white/15 bg-navy shadow-[0_50px_100px_-40px_rgba(0,0,0,0.8)]">
              <div className="relative aspect-[4/5] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-architecture.jpg"
                  alt="Modern glass architecture looking upward"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-display text-[11px] font-bold tracking-[0.2em] text-sky uppercase">
                      Design · Engineering · AI
                    </p>
                    <p className="font-display mt-1.5 text-2xl leading-tight font-semibold text-white sm:text-[1.7rem]">
                      Ideas to impact.
                    </p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-navy">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>

            {/* Floating card: genuine working terms */}
            <div className="float-slow absolute top-8 -left-2 hidden w-[190px] rounded-2xl border border-white/60 bg-white p-4 text-navy shadow-2xl sm:block lg:-left-6">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-soft text-accent">
                  <CalendarCheck className="h-4 w-4" />
                </span>
                <span className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                  How we work
                </span>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs leading-snug text-ink">
                <li>Fixed price before start</li>
                <li>Weekly demo checkpoints</li>
                <li>Reply in one business day</li>
              </ul>
            </div>

            <div className="float-slower absolute -bottom-2 right-4 hidden items-center gap-2 rounded-xl border border-white/15 bg-navy/85 px-4 py-3 text-xs text-white/80 shadow-xl backdrop-blur-md sm:flex">
              <ShieldCheck className="h-4 w-4 text-sky" />
              NDA available on request
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
