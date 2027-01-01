import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  MessagesSquare,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import SelectedProjects from "@/components/SelectedProjects";
import Services from "@/components/Services";
import Impact from "@/components/Impact";
import EnterpriseTrustStrip from "@/components/EnterpriseTrustStrip";
import Process from "@/components/Process";
import Technologies from "@/components/Technologies";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { differentiators, site } from "@/lib/site";

const ticker = [
  "Web Development",
  "Web Apps & SaaS",
  "Mobile App Development",
  "AI Agents & Automation",
  "Data & Cloud Engineering",
  "Ideas to Impact",
];

const principleIcons: LucideIcon[] = [Target, Code2, MessagesSquare, TrendingUp];

function TickerRow({ hidden }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ticker.map((item) => (
        <span key={item} className="flex items-center">
          <span className="font-display px-5 text-sm font-semibold tracking-[0.16em] whitespace-nowrap text-ink uppercase sm:px-8 sm:text-base">
            {item}
          </span>
          <span className="text-lg leading-none text-accent" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

const companyHighlights = [
  "Senior-Led Architecture",
  "UK & US Time-Zone Overlap",
  "Product & Service Engineering",
  "Direct Technical Leadership",
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Services marquee band */}
      <div
        className="marquee-band relative flex overflow-hidden border-y border-line bg-surface py-4 select-none sm:py-5"
        aria-label="Core capabilities"
      >
        <div className="animate-marquee flex w-max shrink-0 items-center">
          <TickerRow />
          <TickerRow hidden />
        </div>
      </div>

      {/* Our Products (Dark #141414) */}
      <Products />

      {/* Selected Client Projects & Case Studies (Light #FAFAFA) */}
      <SelectedProjects />

      {/* 5-Card Services Bento Grid */}
      <Services />

      {/* Enterprise Capability Metrics */}
      <Impact />

      {/* Why Infragle */}
      <section className="border-t border-line bg-paper py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="04 — Why Infragle"
              title={
                <>
                  A better way to <span className="text-accent">build digital products.</span>
                </>
              }
              description="Four engineering principles we maintain on every engagement, from architecture to post-launch scale."
            />
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:gap-5">
            {differentiators.map((d, i) => {
              const Icon = principleIcons[i] ?? Target;
              return (
                <Reveal key={d.title} delay={i * 60}>
                  <div className="card-lift group relative h-full overflow-hidden rounded-2xl border border-line bg-card p-7 sm:p-8">
                    <span
                      className="font-display pointer-events-none absolute -top-3 right-5 text-[5rem] leading-none font-semibold tracking-tight text-soft select-none transition-colors duration-500 group-hover:text-accent/15"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-soft text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display mt-6 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                      {d.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">{d.text}</p>
                    <span
                      className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enterprise Trust Strip */}
      <EnterpriseTrustStrip />

      {/* Process */}
      <Process />

      {/* Enterprise Tech Stack (Dark #141414) */}
      <Technologies />

      {/* Corporate Positioning — Single Consolidated Company Section */}
      <section className="relative overflow-hidden border-t border-line bg-surface py-20 sm:py-28">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <span className="eyebrow">06 — About Infragle</span>
            <h2 className="font-display mt-5 max-w-xl text-[2.1rem] leading-[1.07] font-semibold tracking-tight text-ink sm:text-[2.8rem] lg:text-[3.1rem]">
              Senior-Led Engineering.{" "}
              <span className="text-accent">Enterprise Execution.</span>
            </h2>
            <div className="mt-6 max-w-xl space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
              <p>
                Infragle is a product and service engineering company partnering with
                growth-stage startups and enterprises across the US, UK, and global
                markets.
              </p>
              <p>
                Every engagement is led directly by senior architects and product
                engineers—eliminating handoff friction, accelerating delivery, and
                ensuring your software is built to scale.
              </p>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2">
              {companyHighlights.map((p) => (
                <li
                  key={p}
                  className="rounded-full border border-line bg-card px-3.5 py-1.5 text-xs font-semibold text-ink"
                >
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/about" className="btn btn-primary">
                About Infragle
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Start a Conversation
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5 lg:col-start-8">
            <div className="relative mx-auto max-w-[480px]">
              <div
                className="absolute -right-4 -bottom-5 h-32 w-32 rounded-3xl bg-charcoal sm:h-40 sm:w-40"
                aria-hidden="true"
              />
              <div className="frame img-zoom relative overflow-hidden rounded-[1.5rem]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/agency-space.jpg"
                    alt="Infragle engineering workspace"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 text-[11px] font-semibold tracking-[0.16em] text-on-dark uppercase">
                    Product &amp; Service Engineering
                  </div>
                </div>
              </div>

              <div className="float-slower absolute -top-6 -left-3 hidden rounded-2xl border border-line bg-card px-4 py-3 shadow-xl sm:block lg:-left-8">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                  Global Delivery
                </p>
                <p className="font-display mt-0.5 text-base font-semibold text-ink">
                  US · UK · Global
                </p>
                <p className="mt-0.5 text-xs text-muted">Direct senior overlap · {site.timezone}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <Faq />

      {/* Final CTA */}
      <CtaBand />
    </main>
  );
}
